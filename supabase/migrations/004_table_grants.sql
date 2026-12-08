-- RUBELS AND ANGELS - Schema & Table Grants
-- Migration: 004_table_grants.sql
-- Fixes PostgreSQL "permission denied for table profiles" (SQLSTATE 42501)
-- when default privileges do not grant table access to Supabase roles.

grant usage on schema public to anon, authenticated, service_role;

-- Service role (used by server-side admin client) gets full privileges
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant all on all routines in schema public to service_role;

-- Authenticated users get table privileges, strictly enforced by RLS policies
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.is_active_staff() to authenticated, anon;
grant execute on function public.is_admin() to authenticated, anon;
grant execute on function public.is_super_admin() to authenticated, anon;

-- Anonymous users get read-only access to public-facing tables (enforced by RLS)
grant select on
  public.branches,
  public.categories,
  public.menu_items,
  public.site_settings,
  public.reviews,
  public.reward_campaigns,
  public.qr_codes,
  public.promotions
to anon;

