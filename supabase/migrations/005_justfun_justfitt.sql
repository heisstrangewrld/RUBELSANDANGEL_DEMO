-- JUSTFUN + JUSTFITT - Additive Schema Migration
-- Migration: 005_justfun_justfitt.sql
-- Non-destructive: adds JUSTFITT gym tables & JUSTFUN online order history without dropping existing data.

-- 1. GYM MEMBERSHIP PLANS
create table if not exists public.gym_memberships (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  tagline text,
  price numeric(12, 2) not null default 0 check (price >= 0),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('daily', 'weekly', 'monthly', 'quarterly', 'annual')),
  benefits jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_gym_memberships_updated_at
  before update on public.gym_memberships
  for each row execute function public.set_updated_at();

-- 2. GYM FITNESS PROGRAMMES
create table if not exists public.gym_programmes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  intensity text,
  schedule_note text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_gym_programmes_updated_at
  before update on public.gym_programmes
  for each row execute function public.set_updated_at();

-- 3. GYM MEMBERSHIP APPLICATIONS
create table if not exists public.gym_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  plan_id uuid references public.gym_memberships(id) on delete set null,
  plan_name text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  fitness_goal text,
  preferred_start_date date,
  status text not null default 'pending' check (status in ('pending', 'active', 'paused', 'cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_gym_applications_user on public.gym_applications(user_id);
create index if not exists idx_gym_applications_email on public.gym_applications(email);

create trigger trg_gym_applications_updated_at
  before update on public.gym_applications
  for each row execute function public.set_updated_at();

-- 4. RESTAURANT ONLINE ORDERS
create table if not exists public.restaurant_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  fulfillment_type text not null default 'pickup' check (fulfillment_type in ('dine_in', 'pickup', 'delivery')),
  delivery_address text,
  items jsonb not null default '[]'::jsonb,
  total_amount numeric(12, 2) not null default 0 check (total_amount >= 0),
  instructions text,
  channel text not null default 'web' check (channel in ('web', 'whatsapp')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_restaurant_orders_user on public.restaurant_orders(user_id);
create index if not exists idx_restaurant_orders_number on public.restaurant_orders(order_number);

create trigger trg_restaurant_orders_updated_at
  before update on public.restaurant_orders
  for each row execute function public.set_updated_at();

-- RLS Policies
alter table public.gym_memberships enable row level security;
alter table public.gym_programmes enable row level security;
alter table public.gym_applications enable row level security;
alter table public.restaurant_orders enable row level security;

create policy "Public can read active gym memberships"
  on public.gym_memberships for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage gym memberships"
  on public.gym_memberships for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public can read active gym programmes"
  on public.gym_programmes for select
  using (is_active = true or public.is_active_staff());

create policy "Admins can manage gym programmes"
  on public.gym_programmes for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users can view own gym applications"
  on public.gym_applications for select
  using (auth.uid() = user_id or public.is_active_staff());

create policy "Admins can manage gym applications"
  on public.gym_applications for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Users can view own restaurant orders"
  on public.restaurant_orders for select
  using (auth.uid() = user_id or public.is_active_staff());

create policy "Admins can manage restaurant orders"
  on public.restaurant_orders for all
  using (public.is_admin())
  with check (public.is_admin());

-- Grants
grant all on public.gym_memberships, public.gym_programmes, public.gym_applications, public.restaurant_orders to service_role;
grant select, insert, update, delete on public.gym_memberships, public.gym_programmes, public.gym_applications, public.restaurant_orders to authenticated;
grant select on public.gym_memberships, public.gym_programmes to anon;

