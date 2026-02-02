import Link from "next/link";
import { cookies } from "next/headers";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { createClient } from "@/lib/supabase/server";

type MatchRow = {
  id: string;
  starts_at: string;
  opponent: string;
  location: "home" | "away";
  status: "preparation" | "convocations" | "done" | "cancelled";
  team_id: string;
};

function StatusPill({ value }: { value: MatchRow["status"] }) {
  const tone =
    value === "preparation"
      ? "bg-brand-500/20 text-white"
      : value === "convocations"
      ? "bg-white/10 text-white/90"
      : value === "done"
      ? "bg-white/10 text-white/70"
      : "bg-white/10 text-white/70";

  const label =
    value === "preparation"
      ? "Préparation"
      : value === "convocations"
      ? "Convocations"
      : value === "done"
      ? "Terminé"
      : "Annulé";

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{label}</span>;
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  }).format(d);
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default async function MatchsPage() {
  const cookieStore = await cookies();
  const activeTeamId = cookieStore.get("gba_active_team_id")?.value;

  const supabase = await createClient();

  let scoped: MatchRow[] = [];
  if (activeTeamId) {
    const { data } = await supabase
      .from("matches")
      .select("id, starts_at, opponent, location, status, team_id")
      .eq("team_id", activeTeamId)
      .order("starts_at", { ascending: true })
      .returns<MatchRow[]>();

    scoped = data || [];
  }

  const nextMatch = scoped[0];

  return (
    <DashboardShell title="Matchs & préparation">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* List */}
        <div className="rounded-2xl border border-white/10 bg-white/5">
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <div className="text-sm font-extrabold">Calendrier</div>
              <div className="mt-1 text-xs text-white/60">Clique un match pour ouvrir la fiche</div>
            </div>
            {nextMatch ? (
              <Link
                href={`/dashboard/matchs/${nextMatch.id}`}
                className="rounded-full bg-brand-500 px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0B6FB8]"
              >
                Ouvrir le prochain
              </Link>
            ) : (
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/70">
                Aucun match
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-t border-white/10 bg-white/5 text-xs text-white/70">
                <tr>
                  <th className="px-5 py-3 font-semibold whitespace-nowrap">Date</th>
                  <th className="px-5 py-3 font-semibold whitespace-nowrap">Heure</th>
                  <th className="px-5 py-3 font-semibold">Adversaire</th>
                  <th className="px-5 py-3 font-semibold whitespace-nowrap">Lieu</th>
                  <th className="px-5 py-3 font-semibold whitespace-nowrap">État</th>
                  <th className="px-5 py-3 font-semibold whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {scoped.map((m) => (
                  <tr key={m.id} className="hover:bg-white/5">
                    <td className="px-5 py-3 text-white/75 whitespace-nowrap">{formatDateTime(m.starts_at)}</td>
                    <td className="px-5 py-3 text-white/75 whitespace-nowrap">{formatTime(m.starts_at)}</td>
                    <td className="px-5 py-3 text-white/75">{m.opponent}</td>
                    <td className="px-5 py-3 text-white/75 whitespace-nowrap">
                      {m.location === "home" ? "Domicile" : "Extérieur"}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <StatusPill value={m.status} />
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <Link
                        href={`/dashboard/matchs/${m.id}`}
                        className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
                      >
                        Ouvrir fiche
                      </Link>
                    </td>
                  </tr>
                ))}

                {activeTeamId && scoped.length === 0 ? (
                  <tr>
                    <td className="px-5 py-6 text-sm text-white/60" colSpan={6}>
                      Aucun match pour cette équipe (données Supabase).
                    </td>
                  </tr>
                ) : null}

                {!activeTeamId ? (
                  <tr>
                    <td className="px-5 py-6 text-sm text-white/60" colSpan={6}>
                      Aucune équipe active. Va dans “Sélection équipe” si besoin.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-extrabold">Prochain match</div>

            {nextMatch ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs text-white/60">
                  {formatDateTime(nextMatch.starts_at)} · {formatTime(nextMatch.starts_at)} ·{" "}
                  {nextMatch.location === "home" ? "Domicile" : "Extérieur"}
                </div>
                <div className="mt-2 text-base font-extrabold">GBA vs {nextMatch.opponent}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusPill value={nextMatch.status} />
                </div>

                <div className="mt-4 grid gap-2">
                  <Link
                    href={`/dashboard/matchs/${nextMatch.id}`}
                    className="rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-extrabold text-white hover:bg-[#0B6FB8]"
                  >
                    Ouvrir la fiche match
                  </Link>
                  <Link
                    href="/dashboard/convocations"
                    className="rounded-2xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/15"
                  >
                    Convocations / confirmations
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/70">
                Aucun match disponible.
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-extrabold">Note</div>
            <p className="mt-2 text-sm text-white/70 leading-6">
              Cette page lit maintenant les matchs depuis Supabase (table `matches`) avec RLS.
            </p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
