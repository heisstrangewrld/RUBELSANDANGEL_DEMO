-- RUBELS AND ANGELS - Initial Database Schema
-- Migration: 001_initial_schema.sql

create extension if not exists "pgcrypto";

-- Helper trigger function to keep updated_at current
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. PROFILES (Linked to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'staff' check (role in ('super_admin', 'admin', 'staff')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- 2. BRANCHES
create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  address text not null,
  phone text,
  whatsapp_number text,
  opening_hours text,
  maps_url text,
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_branches_slug on public.branches(slug);
create index if not exists idx_branches_active on public.branches(is_active, sort_order);

create trigger trg_branches_updated_at
  before update on public.branches
  for each row execute function public.set_updated_at();

-- 3. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_categories_slug on public.categories(slug);
create index if not exists idx_categories_active on public.categories(is_active, sort_order);

create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- 4. MENU ITEMS
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  price numeric(12, 2) not null check (price >= 0),
  image_url text,
  is_available boolean not null default true,
  is_bestseller boolean not null default false,
  is_popular boolean not null default false,
  is_recommended boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_menu_items_category on public.menu_items(category_id);
create index if not exists idx_menu_items_slug on public.menu_items(slug);
create index if not exists idx_menu_items_flags on public.menu_items(is_available, is_bestseller, is_popular, is_recommended);

create trigger trg_menu_items_updated_at
  before update on public.menu_items
  for each row execute function public.set_updated_at();

-- 5. SITE SETTINGS
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique,
  setting_value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_settings_key on public.site_settings(setting_key);

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- 6. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text,
  customer_phone text,
  branch_id uuid references public.branches(id) on delete set null,
  rating integer not null check (rating >= 1 and rating <= 5),
  review_text text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'hidden')),
  is_featured boolean not null default false,
  admin_reply text,
  client_fingerprint text,
  created_at timestamptz not null default now(),
  moderated_at timestamptz,
  moderated_by uuid references public.profiles(id) on delete set null
);

create index if not exists idx_reviews_status on public.reviews(status, created_at desc);
create index if not exists idx_reviews_branch on public.reviews(branch_id);
create index if not exists idx_reviews_featured on public.reviews(status, is_featured);

-- 7. REWARD CAMPAIGNS
create table if not exists public.reward_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric(10, 2) not null check (discount_value > 0),
  minimum_spend numeric(12, 2) not null default 0 check (minimum_spend >= 0),
  expiry_days integer not null default 30 check (expiry_days > 0),
  max_redemptions integer check (max_redemptions is null or max_redemptions > 0),
  max_per_customer integer not null default 1 check (max_per_customer >= 1),
  eligible_branch_ids uuid[],
  combinable_with_promotions boolean not null default false,
  min_rating_required integer not null default 1 check (min_rating_required >= 1 and min_rating_required <= 5),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_reward_campaigns_updated_at
  before update on public.reward_campaigns
  for each row execute function public.set_updated_at();

-- 8. REWARD VOUCHERS
create table if not exists public.reward_vouchers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  review_id uuid unique references public.reviews(id) on delete set null,
  campaign_id uuid references public.reward_campaigns(id) on delete set null,
  customer_phone text,
  customer_email text,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric(10, 2) not null check (discount_value > 0),
  minimum_spend numeric(12, 2) not null default 0 check (minimum_spend >= 0),
  expires_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'redeemed', 'expired', 'revoked')),
  redeemed_at timestamptz,
  redeemed_by uuid references public.profiles(id) on delete set null,
  redeemed_branch_id uuid references public.branches(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_reward_vouchers_code on public.reward_vouchers(code);
create index if not exists idx_reward_vouchers_status on public.reward_vouchers(status, expires_at);
create index if not exists idx_reward_vouchers_phone on public.reward_vouchers(customer_phone);

-- 9. QR CODES
create table if not exists public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  branch_id uuid references public.branches(id) on delete cascade,
  destination_url text not null,
  is_active boolean not null default true,
  scan_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_qr_codes_branch on public.qr_codes(branch_id);

create trigger trg_qr_codes_updated_at
  before update on public.qr_codes
  for each row execute function public.set_updated_at();

-- 10. PAYMENT RECORDS (Manual transfer claim & admin verification)
create table if not exists public.payment_records (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid references public.branches(id) on delete set null,
  customer_name text,
  customer_reference text not null,
  amount numeric(12, 2) check (amount is null or amount >= 0),
  status text not null default 'pending_verification' check (status in ('pending_verification', 'confirmed', 'rejected')),
  confirmation_method text,
  notes text,
  confirmed_by uuid references public.profiles(id) on delete set null,
  confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_payment_records_status on public.payment_records(status, created_at desc);

-- 11. PROMOTIONS
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  badge_text text,
  start_date date,
  end_date date,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_promotions_updated_at
  before update on public.promotions
  for each row execute function public.set_updated_at();

-- 12. ADMIN ACTIVITY LOGS
create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_logs_created on public.admin_activity_logs(created_at desc);

