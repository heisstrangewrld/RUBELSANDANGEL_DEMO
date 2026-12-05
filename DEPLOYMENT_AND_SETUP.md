# Rubels and Angels — Deployment & Owner Setup Guide

## 1. Environment Variables

Create `.env.local` for local development and configure the same variables in **Vercel Project Settings -> Environment Variables**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
```

> **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in client code or commit `.env.local` to GitHub.

---

## 2. Supabase Database & Storage Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** and run the migration files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_storage_buckets.sql`
3. Run `supabase/seed.sql` to populate the five Lagos branches (Surulere, Akoka, Festac, Ajao Estate, Ikeja), starter categories, sample placeholder dishes, default settings, reward campaign, and initial QR code records.
4. Create your first **Super Admin** account:
   - In Supabase Dashboard -> **Authentication -> Users -> Add user**, create an email + password user.
   - Copy the new user's UUID and run in SQL Editor:
     ```sql
     insert into public.profiles (id, full_name, email, role, is_active)
     values ('PASTE-USER-UUID', 'Owner Name', 'owner@rubelsandangels.com', 'super_admin', true);
     ```
5. Sign in at `/admin/login`.

---

## 3. Vercel Deployment

1. Push this repository to GitHub (`main` branch).
2. Import the repository in [Vercel](https://vercel.com).
3. Add all four environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy and verify:
   - `GET /api/health` returns `{"ok": true, "supabaseConfigured": true}`.
   - `/welcome` and `/welcome?branch=surulere` load cleanly.
   - `/admin/login` signs in and opens `/admin`.
5. Once your custom domain is connected in Vercel, update `NEXT_PUBLIC_SITE_URL` to that permanent domain, redeploy, and download/print your QR codes from `/admin/qr-codes`.

---

## 4. Outstanding Business Information Needed Before Launch

Replace all starter placeholders from `/admin` before going live:

- [ ] **Official Rubels and Angels Logo** (replace `BrandLogo` monogram / upload official logo asset).
- [ ] **Food Photographs** (upload real dish photos in `/admin/menu`).
- [ ] **Branch Photographs** (upload real photos for Surulere, Akoka, Festac, Ajao Estate, and Ikeja in `/admin/branches`).
- [ ] **Actual Menu & NGN Prices** (replace sample dishes in `/admin/menu` and configure categories in `/admin/categories`).
- [ ] **Official Central Company Bank Account** (Bank Name, Account Name, Account Number, and payment instructions in `/admin/settings`).
- [ ] **Official WhatsApp Business Number** (international format, e.g., `2348012345678`, in `/admin/settings` and optionally per branch in `/admin/branches`).
- [ ] **Branch Phone Numbers & Opening Hours** (update each of the 5 branches in `/admin/branches`).
- [ ] **Authentic About Us Story & Social Media Links** (update in `/admin/settings`).
- [ ] **Reward Campaign Rules** (confirm discount percentage/amount, minimum spend, and validity days in `/admin/rewards`).
- [ ] **Physical QR Code Testing** (print or display a QR from `/admin/qr-codes` and scan with a real iOS/Android camera to confirm it opens `https://<production-domain>/welcome?branch=<slug>`).

