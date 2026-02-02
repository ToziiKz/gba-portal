# Supabase setup (GBA Portal)

## 1) Configure Auth providers
In Supabase Dashboard → Authentication → Providers:
- Enable **Email** (OTP / magic link)
- (Later) Enable **Google** / **Azure** if you want to avoid email rate limits in dev

In Authentication → URL Configuration:
- Site URL: `http://localhost:3000`
- Redirect URLs:
  - `http://localhost:3000/**`
  - (later) your production domain

## 2) Apply schema + RLS
Run the SQL in `supabase/schema.sql` in Supabase SQL editor.

You can re-run it safely (it uses `create table if not exists` and safe seed inserts).

Then, assign memberships:
- Add rows in `public.memberships` for your users:
  - `role='admin'` for bureau/admins (per team)
  - `role='coach'` per team for coaches

## 3) How staff access works
- `/dashboard/*` requires a valid Supabase session (middleware)
- Coaches must have an active team selected (cookie `gba_active_team_id`)
- Data access must be enforced by **RLS** (not only UI filtering)
