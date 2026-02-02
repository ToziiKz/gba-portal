import Link from "next/link";
import { cookies } from "next/headers";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DataTable } from "@/components/dashboard/DataTable";
import { StatCard } from "@/components/dashboard/StatCard";
import { SpotlightCard } from "@/components/SpotlightCard";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const teamName = cookieStore.get("gba_team")?.value;

  return (
    <DashboardShell title="Aperçu">
      {/* Hero */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs font-semibold text-white/60">Espace staff</div>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white">
              Pilotage du club, sans friction
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/70 leading-6">
              Tout ce dont le staff a besoin, au même endroit : matchs, convocations, documents, planning.
            </p>
            {teamName ? (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                <span className="h-2 w-2 rounded-full bg-brand-500" />
                Équipe active : {teamName}
              </div>
            ) : null}
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <Link
              href="/dashboard/matchs"
              className="rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-extrabold text-white hover:bg-[#0B6FB8]"
            >
              Voir les matchs
            </Link>
            <Link
              href="/dashboard/convocations"
              className="rounded-2xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/15"
            >
              Gérer les convocations
            </Link>
            <Link
              href="/dashboard/documents"
              className="rounded-2xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/15"
            >
              Documents
            </Link>
            <Link
              href="/dashboard/planning"
              className="rounded-2xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/15"
            >
              Planning
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <StatCard label="Membres" value="128" hint="Joueurs + dirigeants" />
        <StatCard label="Matchs (30 j)" value="12" hint="Domicile + extérieur" />
        <StatCard label="Présences (semaine)" value="86%" hint="Moyenne entraînements" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <DataTable
          title="Prochains matchs"
          columns={[
            { key: "date", label: "Date", className: "whitespace-nowrap" },
            { key: "equipe", label: "Équipe" },
            { key: "adversaire", label: "Adversaire" },
            { key: "lieu", label: "Lieu", className: "whitespace-nowrap" },
          ]}
          rows={[
            { date: "Dim 02/02", equipe: "Seniors A", adversaire: "FC Exemple", lieu: "Domicile" },
            { date: "Sam 08/02", equipe: "U15", adversaire: "AS Démo", lieu: "Extérieur" },
            { date: "Dim 09/02", equipe: "Seniors B", adversaire: "US Test", lieu: "Domicile" },
          ]}
        />

        <SpotlightCard eyebrow="TEMPS RÉEL" title="Activité" className="p-5">
          <ul className="mt-2 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
              <div>
                <div className="font-semibold">Convocations envoyées</div>
                <div className="text-xs text-white/60">U15 · 14 joueurs · il y a 2h</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-white/40" />
              <div>
                <div className="font-semibold">Document ajouté</div>
                <div className="text-xs text-white/60">Règlement intérieur.pdf · hier</div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-white/40" />
              <div>
                <div className="font-semibold">Présences mises à jour</div>
                <div className="text-xs text-white/60">Seniors A · entraînement</div>
              </div>
            </li>
          </ul>
        </SpotlightCard>
      </div>

      <SpotlightCard eyebrow="À VENIR" title="Ce que tu vas gagner" className="mt-4 p-5">
        <p className="text-sm text-white/70 leading-6">
          Une interface staff rapide et lisible. Ensuite on branche le “vrai” back-office (joueurs, convocations,
          documents) pour que tout soit à jour automatiquement.
        </p>
      </SpotlightCard>
    </DashboardShell>
  );
}
