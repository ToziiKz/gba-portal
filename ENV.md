# ENV / Setup — GBA Portal

## Variables locales
Créer `gba-portal/.env.local` :
- `NEXT_PUBLIC_SUPABASE_URL=...`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`

## Supabase — Auth URLs
Dans Supabase → Authentication → URL Configuration :
- Site URL : `http://localhost:3000`
- Redirect URLs :
  - `http://localhost:3000/**`

## Supabase — Schéma & RLS
Exécuter `supabase/schema.sql` dans Supabase SQL editor.

Ensuite :
- Créer un user via `/login`
- Dans `public.memberships`, ajouter :
  - `role=admin` pour l’admin
  - `role=coach` + `team_id` pour un coach

## Dév
- `npm install`
- `npm run dev`

## Dépannage
- Magic link rate limit : attendre 5–15 min, éviter les multiples clics, le bouton “Envoyer” a un cooldown.
