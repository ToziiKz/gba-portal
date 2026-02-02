# Conventions — GBA Portal

Objectif : un codebase simple, cohérent, et safe (auth/RLS) sans sur‑ingénierie.

## Portée
- **Public** : toutes les pages hors `/dashboard/*` restent publiques.
- **Privé** : **tout `/dashboard/*`** est protégé par authentification (middleware).

## Langue
- **UI/UX : français** (textes, labels, titres).
- **Code : anglais simple** (noms de variables/fonctions/types). Les routes restent en français existant (`/matchs`, `/membres`, etc.).

## Stack
- Next.js App Router
- Tailwind
- Supabase Auth + RLS

## Conventions de routes
- Pages dashboard : `/dashboard/<module>`
- Pages staff utilitaires : `/staff/<action>` (ex: sélection d’équipe)

## Données / sécurité
- Toute donnée “staff” doit venir de Supabase avec **RLS** (pas de filtrage uniquement côté client).
- Pas de secret dans le repo. Les clés restent dans `.env.local`.

## Qualité
Avant commit :
- `npm run lint`
- `npm run build`

## Commits
Format : `type: message`
- `auth:` pour login/RLS/sessions
- `ui:` pour composants/styles
- `data:` pour schéma/seed
- `fix:` pour bugs

## Principes
- Small commits, faciles à rollback.
- Toujours rendre l’état utilisateur visible (connecté/déconnecté, rôle, équipe active).
