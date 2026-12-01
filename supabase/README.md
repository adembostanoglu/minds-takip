# Supabase migration tracking

Production migration history is maintained by Supabase. From 2026-12-01 onward, every schema/permission change made for Mind's Takip is also committed here using the exact production migration version.

Important:
- Do not edit an already-applied migration.
- New database changes should be created as a new migration and committed in the same change set as the frontend code that depends on them.
- The pre-2026-12-01 production schema predates this repository baseline. Before attempting a full local rebuild, pull the remote schema with the Supabase CLI and review the generated baseline rather than inventing historical SQL.
- Never commit production user data, tokens, passwords, or OAuth secrets.
