import { cookies } from "next/headers";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ui } from "@/components/ui";

const teams = ["Seniors A", "Seniors B", "U15", "U13"]; 

const events = [
  { id: "sena-mar", t: "Mar · Entraînement Seniors", h: "19:00", tag: "Terrain", team: "Seniors A" },
  { id: "u15-mer", t: "Mer · Entraînement U15", h: "17:30", tag: "Terrain", team: "U15" },
  { id: "bureau-ven", t: "Ven · Réunion bureau", h: "20:30", tag: "Clubhouse", team: "Bureau" },
  { id: "sena-dim", t: "Dim · Match Seniors A", h: "15:00", tag: "Domicile", team: "Seniors A" },
];

export default async function PlanningPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("gba_role")?.value;
  const team = cookieStore.get("gba_team")?.value;

  const scopedTeams = role === "coach" && team ? [team] : teams;
  const scopedEvents = role === "coach" && team ? events.filter((e) => e.team === team) : events;
  return (
    <DashboardShell title="Planning & présences">
      <div className="grid gap-4">
        {/* Filters */}
        <SpotlightCard eyebrow="FILTRES" title="Vue" className="p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {scopedTeams.map((t) => (
                <button
                  key={t}
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 hover:bg-white/15"
                >
                  {t}
                </button>
              ))}
              {role !== "coach" ? (
                <button className="rounded-full bg-brand-500/20 px-4 py-2 text-xs font-extrabold text-white">
                  Tous
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={ui.button.secondary}>Exporter</button>
              <button className={ui.button.primary}>+ Ajouter</button>
            </div>
          </div>
          <div className="mt-3 text-xs text-white/60">(démo) filtres par équipe / catégorie + vues</div>
        </SpotlightCard>

        {/* Content */}
        <div className="grid gap-4 lg:grid-cols-2">
          <SpotlightCard eyebrow="SEMAINE" title="Événements du club" className="p-6">
            <ul className="mt-2 space-y-3 text-sm text-white/75">
              {scopedEvents.map((e) => (
                <li key={e.id} className={`${ui.card.interactive} px-4 py-3`.trim()}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-extrabold text-white/85">{e.t}</div>
                      <div className="mt-1 text-xs text-white/60">{e.tag} · {e.team}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/60">{e.h}</div>
                      <button className="mt-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/15">
                        Gérer
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard eyebrow="PRÉSENCES" title={`${team || "Seniors A"} · entraînement (démo)`} className="p-6">
            <div className="flex items-end justify-between">
              <div className="text-xs text-white/60">Taux moyen</div>
              <div className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-extrabold text-white">86%</div>
            </div>

            <div className="mt-4 grid gap-2">
              {[
                { n: "Dupont Louis", s: "Présent" },
                { n: "Rossi Enzo", s: "Présent" },
                { n: "Bernard Paul", s: "Incertain" },
                { n: "Martin Clara", s: "Absent" },
              ].map((p) => (
                <div key={p.n} className={`${ui.card.interactive} px-4 py-3`.trim()}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">{p.n}</div>
                    <div className="flex flex-wrap gap-2">
                      <button className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/15">
                        Présent
                      </button>
                      <button className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/15">
                        Absent
                      </button>
                      <button className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/15">
                        Incertain
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-white/60">Statut actuel : {p.s}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <button className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15">
                Relancer les non-répondus (démo)
              </button>
              <button className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-extrabold text-white hover:bg-[#0B6FB8]">
                Envoyer un rappel (démo)
              </button>
            </div>

            <div className="mt-3 text-xs text-white/60">
              (démo) ici on branchera : push, WhatsApp, et relances automatiques.
            </div>
          </SpotlightCard>
        </div>
      </div>
    </DashboardShell>
  );
}
