import Link from "next/link";
import { cookies } from "next/headers";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DataTable } from "@/components/dashboard/DataTable";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ui } from "@/components/ui";

const rows = [
  { id: "dupont-louis", nom: "Dupont Louis", role: "Joueur", categorie: "Seniors A", statut: "OK" },
  { id: "martin-clara", nom: "Martin Clara", role: "Coach", categorie: "U15", statut: "OK" },
  { id: "bernard-paul", nom: "Bernard Paul", role: "Dirigeant", categorie: "Bureau", statut: "À compléter" },
];

export default async function MembresPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("gba_role")?.value;
  const team = cookieStore.get("gba_team")?.value;

  const scoped = role === "coach" && team ? rows.filter((r) => r.categorie === team) : rows;

  return (
    <DashboardShell title="Membres">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <DataTable
            title="Liste des membres"
            columns={[
              { key: "nom", label: "Nom" },
              { key: "role", label: "Rôle" },
              { key: "categorie", label: "Catégorie" },
              { key: "statut", label: "Statut" },
            ]}
            rows={scoped}
          />

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-extrabold">Ouvrir une fiche</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {scoped.map((r) => (
                <Link key={r.id} href={`/dashboard/membres/${r.id}`} className={ui.link.underline}>
                  {r.nom}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <SpotlightCard eyebrow="QUALITÉ" title="Ce qu’on veut voir" className="p-6">
            <ul className="space-y-2 text-sm text-white/75">
              <li>• Statuts clairs (licence OK, dossier incomplet, etc.)</li>
              <li>• Documents attachés par personne</li>
              <li>• Filtres par catégorie / rôle</li>
              <li>• Export rapide (bureau / ligue)</li>
            </ul>
          </SpotlightCard>

          <SpotlightCard eyebrow="NEXT" title="Fiche membre" className="p-6">
            <p className="text-sm text-white/70 leading-6">
              Prochaine itération : une fiche membre (profil + documents + présence + contact).
            </p>
          </SpotlightCard>
        </aside>
      </div>
    </DashboardShell>
  );
}
