-- RUBELS AND ANGELS - Row Level Security Policies
-- Migration: 002_rls_policies.sql

-- Helper functions evaluated with security definer to avoid recursive profile queries
create or replace function public.is_active_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin', 'staff')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role = 'super_admin'
  );
$$;

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.branches enable row level security;
alter table public.categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.reviews enable row level security;
alter table public.reward_campaigns enable row level security;
alter table public.reward_vouchers enable row level security;
alter table public.qr_codes enable row level security;
alter table public.payment_records enable row level security;
alter table public.promotions enable row level security;
alter table public.admin_activity_logs enable row level security;

-- PROFILES
create policy "Staff can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Super admins can manage profiles"
  on public.profiles for all
  using (public.is_super_admin())
  with check (public.is_super_admin());

-- BRANCHES
create policy "Public can read active branches"
  on public.branches for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage branches"
  on public.branches for all
  using (public.is_admin())
  with check (public.is_admin());

-- CATEGORIES
create policy "Public can read active categories"
  on public.categories for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

-- MENU ITEMS
create policy "Public can read menu items"
  on public.menu_items for select
  using (true);

create policy "Admins can manage menu items"
  on public.menu_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- SITE SETTINGS
create policy "Public can read public site settings"
  on public.site_settings for select
  using (is_public = true or public.is_active_staff());

create policy "Admins can manage site settings"
  on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- REVIEWS (Public inserts go through validated server API; public reads only approved)
create policy "Public can read approved reviews"
  on public.reviews for select
  using (status = 'approved' or public.is_active_staff());

create policy "Admins can manage reviews"
  on public.reviews for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete reviews"
  on public.reviews for delete
  using (public.is_admin());

-- REWARD CAMPAIGNS
create policy "Public can read active reward campaigns"
  on public.reward_campaigns for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage reward campaigns"
  on public.reward_campaigns for all
  using (public.is_admin())
  with check (public.is_admin());

-- REWARD VOUCHERS (Strictly staff/admin read & server-side issuance/redemption)
create policy "Staff can view reward vouchers"
  on public.reward_vouchers for select
  using (public.is_active_staff());

create policy "Staff can update reward vouchers"
  on public.reward_vouchers for update
  using (public.is_active_staff())
  with check (public.is_active_staff());

create policy "Admins can insert or delete reward vouchers"
  on public.reward_vouchers for insert
  with check (public.is_admin());

create policy "Admins can delete reward vouchers"
  on public.reward_vouchers for delete
  using (public.is_admin());

-- QR CODES
create policy "Public can read active qr codes"
  on public.qr_codes for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage qr codes"
  on public.qr_codes for all
  using (public.is_admin())
  with check (public.is_admin());

-- PAYMENT RECORDS (Public submissions go through validated server API)
create policy "Staff can read payment records"
  on public.payment_records for select
  using (public.is_active_staff());

create policy "Admins can manage payment records"
  on public.payment_records for all
  using (public.is_admin())
  with check (public.is_admin());

-- PROMOTIONS
create policy "Public can read active promotions"
  on public.promotions for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage promotions"
  on public.promotions for all
  using (public.is_admin())
  with check (public.is_admin());

-- ADMIN ACTIVITY LOGS
create policy "Admins can read activity logs"
  on public.admin_activity_logs for select
  using (public.is_admin());

create policy "Staff can insert activity logs"
  on public.admin_activity_logs for insert
  with check (public.is_active_staff());

