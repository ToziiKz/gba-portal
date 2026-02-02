# Roadmap — GBA Portal

## Phase 0 — Base (done/ongoing)
- Auth Supabase (magic link) + callback OK
- Middleware protège `/dashboard/*`
- RBAC: teams + memberships + RLS
- Sélection équipe (coach) + cookie équipe active

## Phase 1 — Dashboard data "réel" (priorité)
Objectif : remplacer les données démo par des vraies tables Supabase avec RLS.
1) Modèle de données minimal :
   - `matches` (date, équipe, adversaire, lieu)
   - `players` (nom, licence, équipe)
   - `convocations` (match_id, player_id, statut)
   - `documents` (team_id, title, storage path)
2) Pages `/dashboard/*` lisent Supabase (server components) + filtrage par équipe active.

## Phase 2 — UX / Ops
- Gestion multi‑équipes (switch rapide)
- Rôles (admin/coach/player) mieux exposés
- Logs / audit simple

## Phase 3 — Extras
- Notifications (email/whatsapp) convocations
- Import/export (CSV)
