-- Applied to production on 2026-12-01.
-- A closed attendance month must be immutable for everyone, including admins.
-- Admins must explicitly unlock the month before making corrections.

create or replace function public.guard_attendance_month_lock()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_date date;
begin
  if tg_op='DELETE' then
    if tg_table_name='attendance_day_status' then
      v_date := old.status_date;
    elsif tg_table_name='attendance_saturday_duty' then
      v_date := old.duty_date;
    elsif tg_table_name in ('attendance_records','attendance_overtime_entries','attendance_intraday_leave_entries') then
      v_date := old.work_date;
    elsif tg_table_name='payroll_adjustments' then
      v_date := old.month;
    else
      v_date := null;
    end if;
  else
    if tg_table_name='attendance_day_status' then
      v_date := new.status_date;
    elsif tg_table_name='attendance_saturday_duty' then
      v_date := new.duty_date;
    elsif tg_table_name in ('attendance_records','attendance_overtime_entries','attendance_intraday_leave_entries') then
      v_date := new.work_date;
    elsif tg_table_name='payroll_adjustments' then
      v_date := new.month;
    else
      v_date := null;
    end if;
  end if;

  if v_date is not null and public.attendance_month_is_locked(v_date) then
    raise exception 'Bu ayın puantajı kilitli. Değişiklik için önce ay kilidini açın.';
  end if;

  if tg_op='DELETE' then return old; end if;
  return new;
end;
$function$;

drop trigger if exists trg_payroll_adjustments_month_lock on public.payroll_adjustments;
create trigger trg_payroll_adjustments_month_lock
before insert or update or delete on public.payroll_adjustments
for each row execute function public.guard_attendance_month_lock();
