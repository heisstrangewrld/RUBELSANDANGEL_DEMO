-- RUBELS AND ANGELS - Storage Buckets & Policies
-- Migration: 003_storage_buckets.sql

insert into storage.buckets (id, name, public)
values ('restaurant-assets', 'restaurant-assets', true)
on conflict (id) do nothing;

create policy "Public can view restaurant assets"
  on storage.objects for select
  using (bucket_id = 'restaurant-assets');

create policy "Admins can upload restaurant assets"
  on storage.objects for insert
  with check (
    bucket_id = 'restaurant-assets'
    and public.is_admin()
  );

create policy "Admins can update restaurant assets"
  on storage.objects for update
  using (
    bucket_id = 'restaurant-assets'
    and public.is_admin()
  );

create policy "Admins can delete restaurant assets"
  on storage.objects for delete
  using (
    bucket_id = 'restaurant-assets'
    and public.is_admin()
  );

