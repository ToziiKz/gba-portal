import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

function Step({ n, label, active }: { n: number; label: string; active?: boolean }) {
  return (
    <div className={active ? "flex items-center gap-3" : "flex items-center gap-3 opacity-60"}>
      <div
        className={
          active
            ? "grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-sm font-black"
            : "grid h-9 w-9 place-items-center rounded-full bg-white/10 text-sm font-extrabold"
        }
      >
        {n}
      </div>
      <div className="text-sm font-semibold">{label}</div>
    </div>
  );
}

function Pill({ children, tone = "soft" }: { children: React.ReactNode; tone?: "soft" | "brand" }) {
  const cls =
    tone === "brand"
      ? "rounded-full bg-brand-500/20 px-3 py-1 text-xs font-extrabold text-white"
      : "rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70";
  return <span className={cls}>{children}</span>;
}

export default function ConvocationsPage() {
  // Frontend mock only — data will be wired later.
  const match = {
    id: "sen-a-2026-02-02",
    equipe: "Seniors A",
    adversaire: "FC Exemple",
    date: "Dim 02/02",
    heure: "15:00",
    lieu: "Domicile",
  };

  const players = [
    { name: "Dupont Louis", st: "OK" },
    { name: "Martin Clara", st: "OK" },
    { name: "Bernard Paul", st: "En attente" },
    { name: "Rossi Enzo", st: "OK" },
    { name: "Morel Lina", st: "Incertain" },
    { name: "Petit Noah", st: "Absent" },
  ] as const;

  const okCount = players.filter((p) => p.st === "OK").length;

  return (
    <DashboardShell title="Convocations">
      {/* Hero */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-white/60">Module</div>
            <h2 className="mt-2 text-2xl font-black tracking-tight">Convocations & confirmations</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/70 leading-6">
              Le staff crée une convocation en 2 minutes, envoie un message prêt à l’emploi, puis suit les réponses en
              temps réel.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/dashboard/matchs"
              className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Choisir un match
            </Link>
            <button className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-extrabold text-white hover:bg-[#0B6FB8]">
              Envoyer (démo)
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {/* Draft card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-sm font-extrabold">Créer une convocation</div>
                <p className="mt-2 text-sm text-white/70 leading-6">
                  Match → joueurs → message → confirmations. (Données mock, back-end à brancher.)
                </p>
              </div>
              <Link
                href={`/dashboard/matchs/${match.id}`}
                className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                Voir la fiche match
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/70">Match</div>
                <div className="mt-2 text-sm font-extrabold">
                  {match.equipe} · vs {match.adversaire}
                </div>
                <div className="mt-1 text-xs text-white/60">
                  {match.date} · {match.heure} · {match.lieu}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/70">Canal</div>
                <div className="mt-2 text-sm font-extrabold">WhatsApp + Email</div>
                <div className="mt-1 text-xs text-white/60">Relance auto · J-1</div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-semibold text-white/70">Message</div>
                <Pill>modèle</Pill>
              </div>
              <div className="mt-2 text-sm text-white/80 leading-6">
                Salut ! Convocation pour le match <b>{match.equipe} vs {match.adversaire}</b> ({match.date} ·
                {match.heure} · {match.lieu}). Merci de confirmer ta présence avant <b>vendredi 20:00</b>.
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15">
                  Modifier
                </button>
                <button className="rounded-full bg-brand-500 px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0B6FB8]">
                  Envoyer (démo)
                </button>
              </div>
            </div>
          </div>

          {/* Confirmations card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold">Confirmations</div>
                <div className="mt-1 text-xs text-white/60">Suivi en temps réel (à brancher)</div>
              </div>
              <Pill tone="brand">{okCount}/{players.length} OK</Pill>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {players.map((p) => (
                <div key={p.name} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                  <div className="text-sm font-semibold">{p.name}</div>
                  <Pill tone={p.st === "OK" ? "brand" : "soft"}>{p.st}</Pill>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15">
                Relancer (démo)
              </button>
              <button className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15">
                Export feuille (démo)
              </button>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-extrabold">Workflow</div>
            <div className="mt-4 space-y-4">
              <Step n={1} label="Choisir le match" active />
              <Step n={2} label="Sélectionner les joueurs" />
              <Step n={3} label="Composer le message" />
              <Step n={4} label="Suivre les réponses" />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-xs font-semibold text-white/60">OBJECTIF</div>
            <p className="mt-2 text-sm text-white/75 leading-6">
              Un module simple, rapide, et “pro” : confirmations instantanées, relances automatiques, et export en 1 clic.
            </p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
