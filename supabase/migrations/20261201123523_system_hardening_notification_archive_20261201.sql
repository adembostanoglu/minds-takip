-- Applied to production on 2026-12-01.
-- Keeps notification history while removing old items from the active inbox,
-- and reduces unnecessary SECURITY DEFINER exposure.

alter table public.app_notifications
  add column if not exists archived_at timestamptz;

create index if not exists app_notifications_user_active_created_idx
  on public.app_notifications(user_id, created_at desc)
  where archived_at is null;

do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as fn
    from pg_proc p
    join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='public' and p.prosecdef
  loop
    execute format('revoke execute on function %s from anon, public', r.fn);
  end loop;
end $$;

do $$
declare r record;
begin
  for r in
    select distinct p.oid::regprocedure as fn
    from pg_trigger t
    join pg_proc p on p.oid=t.tgfoid
    join pg_namespace n on n.oid=p.pronamespace
    where not t.tgisinternal and n.nspname='public'
  loop
    execute format('revoke execute on function %s from authenticated, anon, public', r.fn);
  end loop;
end $$;

revoke execute on function public.process_scheduled_reminders()
  from authenticated, anon, public;

alter default privileges for role postgres in schema public
  revoke execute on functions from anon, public;
