-- 2026-12-02
-- Social-media performance fairness:
-- - 2 full calendar days of grace after content becomes ready
-- - social shares made during the grace window can count into the source month
-- - previous month performance finalizes on day 3, after the grace window closes
-- - October 2026+ finalization uses the V2 performance model

do $$
declare
  d text;
begin
  select pg_get_functiondef(p.oid) into d
  from pg_proc p
  join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='private' and p.proname='calculate_performance_month_v2';

  if d is null then raise exception 'calculate_performance_month_v2 not found'; end if;

  d := replace(
    d,
    ') eval_date',
    ') eval_date,
         least((now() at time zone ''Europe/Istanbul'')::date,
               (date_trunc(''month'',p_month)::date+interval ''1 month - 1 day''+interval ''2 day'')::date) social_eval_date'
  );

  d := replace(
    d,
    'and (ww.ready_at at time zone ''Europe/Istanbul'')::date<=x.eval_date',
    'and (ww.ready_at at time zone ''Europe/Istanbul'')::date<=least(x.month_end,x.social_eval_date)'
  );

  d := replace(
    d,
    'coalesce((select sum(r.quantity) from ready r),0)::numeric expected_qty',
    'coalesce((
        select sum(r.quantity)
        from ready r
        where (r.ready_date + 2) < (now() at time zone ''Europe/Istanbul'')::date
           or exists (
             select 1
             from public.content_shares cs0
             where cs0.work_id=r.id
               and cs0.shared_by=s.person_id
               and cs0.share_date between x.m and x.social_eval_date
           )
      ),0)::numeric expected_qty'
  );

  d := replace(d,'cs.share_date between x.m and x.eval_date','cs.share_date between x.m and x.social_eval_date');
  d := replace(d,'when greatest(0,cs.share_date-r.ready_date)<=1 then 1.00','when greatest(0,cs.share_date-r.ready_date)<=2 then 1.00');
  d := replace(d,'when greatest(0,cs.share_date-r.ready_date)=2 then 0.90','when greatest(0,cs.share_date-r.ready_date)=3 then 0.90');
  d := replace(d,'when greatest(0,cs.share_date-r.ready_date)<=4 then 0.75','when greatest(0,cs.share_date-r.ready_date)<=5 then 0.75');
  d := replace(d,'when greatest(0,cs.share_date-r.ready_date)<=7 then 0.50','when greatest(0,cs.share_date-r.ready_date)<=8 then 0.50');
  d := replace(
    d,
    '''timing_rule'',''Ana iş: work_date→ready_at. Sosyal medya: ready_at→share_date; içerik hazır olmadan sayaç başlamaz.''',
    '''timing_rule'',''Ana iş: work_date→ready_at. Sosyal medya: içerik hazır olduktan sonra 2 tam gün tolerans vardır; ready_at→share_date, ilk 2 gün tam puan ve eksik sayılmaz.'''
  );

  execute d;
end $$;

create or replace function private.finalize_performance_month(p_month date)
returns void
language plpgsql
security definer
set search_path to 'public','private'
as $function$
declare
  m date:=date_trunc('month',p_month)::date;
  today_tr date:=(now() at time zone 'Europe/Istanbul')::date;
  winner record;
begin
  if today_tr < (m + interval '1 month + 2 day')::date then
    raise exception 'share_grace_not_finished';
  end if;

  delete from public.monthly_performance_scores where month=m;

  if m>=date '2026-10-01' then
    insert into public.monthly_performance_scores(
      month,person_id,core_score,timing_score,extra_score,shoot_score,
      total_score,rank,eligible,details,finalized_at
    )
    with c as (
      select * from private.calculate_performance_month_v2(m)
    ), r as (
      select c.*,
             case when c.eligible then
               row_number() over(
                 order by c.total_score desc,
                          coalesce((c.details->>'completion_ratio')::numeric,0) desc,
                          coalesce((c.details->>'timing_ratio')::numeric,0) desc,
                          c.extra_score desc,
                          c.full_name asc
               )::int
             end rk
      from c
    )
    select m,r.person_id,r.core_score,r.timing_score,r.extra_score,
           0::numeric,r.total_score,r.rk,r.eligible,
           (r.details || jsonb_build_object(
             'continuity_score',r.continuity_score,
             'close_score',r.close_score
           )),
           now()
    from r;
  else
    insert into public.monthly_performance_scores(
      month,person_id,core_score,timing_score,extra_score,shoot_score,
      total_score,rank,eligible,details,finalized_at
    )
    with c as (
      select * from private.calculate_performance_month(m)
    ), r as (
      select c.*,
             case when c.eligible then
               row_number() over(
                 order by c.total_score desc,
                          coalesce((c.details->>'completion_ratio')::numeric,0) desc,
                          coalesce((c.details->>'timing_ratio')::numeric,0) desc,
                          c.extra_score desc,
                          c.full_name asc
               )::int
             end rk
      from c
    )
    select m,r.person_id,r.core_score,r.timing_score,r.extra_score,
           r.shoot_score,r.total_score,r.rk,r.eligible,r.details,now()
    from r;
  end if;

  delete from public.employee_month_awards where performance_month=m;
  if m<date '2026-09-01' then return; end if;

  select s.person_id,s.total_score into winner
  from public.monthly_performance_scores s
  where s.month=m
    and s.eligible
    and coalesce((s.details->>'award_eligible')::boolean,false)
  order by s.total_score desc,
           coalesce((s.details->>'completion_ratio')::numeric,0) desc,
           coalesce((s.details->>'timing_ratio')::numeric,0) desc,
           s.extra_score desc,
           s.person_id
  limit 1;

  if winner.person_id is not null then
    insert into public.employee_month_awards(
      performance_month,display_month,person_id,score
    )
    values(m,(m+interval '1 month')::date,winner.person_id,winner.total_score);
  end if;
end;
$function$;

create or replace function public.ensure_current_month_system()
returns void
language plpgsql
security definer
set search_path to 'public','private'
as $function$
declare
  current_month_tr date:=date_trunc('month',(now() at time zone 'Europe/Istanbul')::date)::date;
begin
  insert into public.firm_months(firm_id,month,post_quota,video_quota,owner_id)
  select f.id,current_month_tr,f.default_post_quota,f.default_video_quota,f.owner_id
  from public.firms f where f.active=true
  on conflict(firm_id,month) do nothing;

  perform private.snapshot_assignments(current_month_tr);
  perform private.sync_official_holiday_statuses(
    current_month_tr,
    (current_month_tr + interval '3 months - 1 day')::date
  );
  perform private.seed_saturday_duty_rotation(
    current_month_tr,
    (current_month_tr + interval '3 months - 1 day')::date
  );
end;
$function$;

do $$
declare jid bigint;
begin
  select jobid into jid from cron.job where jobname='finalize-performance-after-share-grace';
  if jid is not null then perform cron.unschedule(jid); end if;
  perform cron.schedule(
    'finalize-performance-after-share-grace',
    '5 0 3 * *',
    'select private.finalize_performance_month((date_trunc(''month'',(now() at time zone ''Europe/Istanbul'')::date)-interval ''1 month'')::date);'
  );
end $$;

-- One-time correction only while the November 2026 grace window is still open.
delete from public.monthly_performance_scores
where month=date '2026-11-01'
  and (now() at time zone 'Europe/Istanbul')::date<=date '2026-12-02';

delete from public.employee_month_awards
where performance_month=date '2026-11-01'
  and (now() at time zone 'Europe/Istanbul')::date<=date '2026-12-02';
