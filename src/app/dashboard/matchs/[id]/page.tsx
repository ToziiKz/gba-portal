import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { createClient } from "@/lib/supabase/server";

type MatchRow = {
  id: string;
  team_id: string;
  starts_at: string;
  opponent: string;
  location: "home" | "away";
  status: "preparation" | "convocations" | "done" | "cancelled";
  notes: string | null;
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
      {children}
    </span>
  );
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const date = new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  }).format(d);
  const time = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(d);
  return `${date} · ${time}`;
}

function statusLabel(status: MatchRow["status"]) {
  switch (status) {
    case "preparation":
      return "Préparation";
    case "convocations":
      return "Convocations";
    case "done":
      return "Terminé";
    case "cancelled":
      return "Annulé";
  }
}

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const cookieStore = await cookies();
  const activeTeamId = cookieStore.get("gba_active_team_id")?.value;

  if (!activeTeamId) {
    // Coaches should pick a team; admins might also want a default.
    redirect("/staff/select-team");
  }

  const supabase = await createClient();

  const { data: match } = await supabase
    .from("matches")
    .select("id, team_id, starts_at, opponent, location, status, notes")
    .eq("id", id)
    .single<MatchRow>();

  if (!match) notFound();

  // Extra safety (besides RLS): prevent cross-team leakage if someone pastes an URL.
  if (match.team_id !== activeTeamId) notFound();

  return (
    <DashboardShell title="Fiche match">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* Main */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs text-white/60">{formatDateTime(match.starts_at)}</div>
                <div className="mt-2 text-2xl font-black tracking-tight">
                  GBA <span className="text-white/60">vs</span> {match.opponent}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Pill>{match.location === "home" ? "Domicile" : "Extérieur"}</Pill>
                  <Pill>Statut : {statusLabel(match.status)}</Pill>
                  <Pill>Match ID : {match.id}</Pill>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/dashboard/convocations"
                  className="rounded-full bg-brand-500 px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0B6FB8]"
                >
                  Convocations / confirmations
                </Link>
                <button
                  type="button"
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
                >
                  Générer feuille (à venir)
                </button>
                <button
                  type="button"
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
                >
                  Export (à venir)
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-semibold text-white/60">Note staff</div>
                <div className="mt-2 text-sm font-semibold text-white/85 leading-6">
                  {match.notes?.trim() ? match.notes : "—"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-semibold text-white/60">Focus</div>
                <div className="mt-2 text-sm font-semibold text-white/85 leading-6">
                  Transitions + pressing coordonné
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-semibold text-white/60">Arbitre</div>
                <div className="mt-2 text-sm font-semibold text-white/85 leading-6">—</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold">Composition</div>
                <div className="mt-1 text-xs text-white/60">(à connecter aux joueurs)</div>
              </div>
              <button
                type="button"
                className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                Modifier
              </button>
            </div>

            <div className="mt-4 text-sm text-white/70">
              Prochaine étape : table <code className="rounded bg-white/10 px-2 py-1 text-xs">players</code> +
              convocations.
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-extrabold">Checklist jour J</div>
            <div className="mt-1 text-xs text-white/60">Ce qui rend le club « pro ».</div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { t: "Licences & papiers", d: "contrôle + accès" },
                { t: "Maillots + chasubles", d: "couleurs + numéros" },
                { t: "Ballons", d: "pression + quantité" },
                { t: "Trousse secours", d: "OK" },
                { t: "Transport", d: "rdv + drivers" },
                { t: "Arbitre", d: "contact + indemnité" },
              ].map((x) => (
                <div
                  key={x.t}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                >
                  <div>
                    <div className="text-sm font-semibold">{x.t}</div>
                    <div className="text-xs text-white/60">{x.d}</div>
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
                  >
                    OK
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-extrabold">Actions</div>
              <Link
                href="/dashboard/matchs"
                className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/15"
              >
                ← retour
              </Link>
            </div>

            <div className="mt-4 grid gap-2">
              <Link
                href="/dashboard/convocations"
                className="rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-extrabold hover:bg-[#0B6FB8]"
              >
                Gérer convocations
              </Link>
              <button
                type="button"
                className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
              >
                Partager au groupe (à venir)
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-xs font-semibold text-white/60">NOTE</div>
            <p className="mt-2 text-sm text-white/75 leading-6">
              Cette fiche lit maintenant le match depuis Supabase (table <code className="rounded bg-white/10 px-2 py-1 text-xs">matches</code>)
              avec RLS.
            </p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
