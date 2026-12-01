-- Applied to production on 2026-12-01.
-- Resolve long-name index collisions left by the generic FK pass and remove
-- a redundant permissive SELECT policy.

create index if not exists ig_oauth_internal_requested_by_idx
  on public.instagram_oauth_states_internal(requested_by);

create index if not exists perf_continuity_created_by_idx
  on public.performance_continuity_exceptions(created_by);

create index if not exists perf_continuity_person_id_idx
  on public.performance_continuity_exceptions(person_id);

drop policy if exists performance_continuity_exceptions_admin_select
  on public.performance_continuity_exceptions;
