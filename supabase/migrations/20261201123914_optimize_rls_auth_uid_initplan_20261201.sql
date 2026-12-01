-- Applied to production on 2026-12-01.
-- Performance-only RLS optimization: preserve policy semantics while
-- evaluating auth.uid() once per statement instead of once per row.

do $$
declare
  r record;
  u text;
  c text;
begin
  for r in
    select n.nspname schema_name,
           cls.relname table_name,
           pol.polname,
           pol.polcmd,
           pg_get_expr(pol.polqual,pol.polrelid) using_expr,
           pg_get_expr(pol.polwithcheck,pol.polrelid) check_expr
    from pg_policy pol
    join pg_class cls on cls.oid=pol.polrelid
    join pg_namespace n on n.oid=cls.relnamespace
    where n.nspname='public'
      and (cls.relname,pol.polname) in (
        ('shoots','shoots insert active team'),
        ('shoots','shoots update own responsible or editor'),
        ('agenda_events','agenda delete creator or admin'),
        ('agenda_events','agenda insert active team'),
        ('agenda_events','agenda update creator or admin'),
        ('agenda_event_assignees','agenda assignees delete event manager'),
        ('agenda_event_assignees','agenda assignees insert event manager'),
        ('salary_rates','salary own or admin read'),
        ('attendance_records','attendance own or admin read'),
        ('attendance_day_status','day status own or admin read'),
        ('payroll_adjustments','payroll adjustments own or admin read'),
        ('attendance_overtime_entries','overtime admin or own pending delete'),
        ('attendance_overtime_entries','overtime own or admin insert'),
        ('attendance_overtime_entries','overtime own or admin read'),
        ('attendance_saturday_duty','attendance_saturday_duty_select'),
        ('app_notifications','notifications read own'),
        ('app_notifications','notifications update own'),
        ('extra_work_history','extra history read related'),
        ('meta_monthly_plans','meta_monthly_plans_delete'),
        ('meta_monthly_plans','meta_monthly_plans_insert'),
        ('meta_monthly_plans','meta_monthly_plans_select'),
        ('meta_monthly_plans','meta_monthly_plans_update'),
        ('firm_contacts','firm contacts insert accessible'),
        ('feedback_items','feedback owner read own')
      )
  loop
    u := case when r.using_expr is null then null else replace(r.using_expr,'auth.uid()','(select auth.uid())') end;
    c := case when r.check_expr is null then null else replace(r.check_expr,'auth.uid()','(select auth.uid())') end;

    if r.polcmd='r' or r.polcmd='d' then
      execute format('alter policy %I on %I.%I using (%s)',r.polname,r.schema_name,r.table_name,u);
    elsif r.polcmd='a' then
      execute format('alter policy %I on %I.%I with check (%s)',r.polname,r.schema_name,r.table_name,c);
    elsif r.polcmd='w' then
      execute format('alter policy %I on %I.%I using (%s) with check (%s)',r.polname,r.schema_name,r.table_name,u,c);
    elsif r.polcmd='*' then
      execute format('alter policy %I on %I.%I using (%s) with check (%s)',r.polname,r.schema_name,r.table_name,u,c);
    end if;
  end loop;
end $$;
