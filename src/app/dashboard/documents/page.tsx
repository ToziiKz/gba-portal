import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ui } from "@/components/ui";
import { FileTable, type FileRow } from "@/components/dashboard/FileTable";

const folders = [
  { name: "Bureau", hint: "admins" },
  { name: "Staff", hint: "coachs" },
  { name: "Parents", hint: "docs utiles" },
  { name: "Licences", hint: "dossiers" },
];

const rows: Array<FileRow> = [
  { name: "Bureau", type: "folder", scope: "Interne", perms: "Bureau", updated: "hier" },
  { name: "Staff", type: "folder", scope: "Interne", perms: "Staff", updated: "hier" },
  { name: "Parents", type: "folder", scope: "Partagé", perms: "Parents", updated: "lundi" },
  { name: "Règlement intérieur.pdf", type: "pdf", scope: "Partagé", perms: "Parents", updated: "il y a 2j" },
  { name: "Modèle convocation.doc", type: "doc", scope: "Interne", perms: "Staff", updated: "il y a 5j" },
  { name: "Feuille match — template.pdf", type: "pdf", scope: "Interne", perms: "Staff", updated: "il y a 1 sem" },
];

export default function DocsPage() {
  return (
    <DashboardShell title="Documents">
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        {/* Sidebar folders */}
        <SpotlightCard eyebrow="DOSSIERS" title="Navigation" className="p-5">
          <div className="space-y-2">
            {folders.map((f) => (
              <button
                key={f.name}
                className={`${ui.card.interactive} w-full px-4 py-3 text-left`.trim()}
              >
                <div className="text-sm font-extrabold text-white/85">{f.name}</div>
                <div className="mt-1 text-xs text-white/60">{f.hint}</div>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold text-white/60">Recherche</div>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-white/40">⌕</span>
              <input
                className="w-full bg-transparent text-sm text-white/80 placeholder:text-white/40 outline-none"
                placeholder="Rechercher (démo)"
              />
            </div>
          </div>
        </SpotlightCard>

        {/* Main */}
        <div className="space-y-4">
          <SpotlightCard eyebrow="BIBLIOTHÈQUE" title="Vue fichiers" className="p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
              <div>
                <div className="text-sm font-extrabold">Racine</div>
                <div className="mt-1 text-xs text-white/60">RBAC + audit + liens temporaires (à brancher)</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className={ui.button.secondary}>Nouveau dossier</button>
                <button className={ui.button.primary}>Ajouter</button>
              </div>
            </div>

            <FileTable rows={rows} />
          </SpotlightCard>

          <div className="grid gap-4 lg:grid-cols-2">
            <SpotlightCard eyebrow="DROITS" title="Lisibilité" className="p-5">
              <ul className="space-y-2 text-sm text-white/75">
                <li>• Bureau : admin total</li>
                <li>• Staff : accès tactique + docs matchs</li>
                <li>• Parents : uniquement documents partagés</li>
              </ul>
            </SpotlightCard>

            <SpotlightCard eyebrow="NEXT" title="Connexion" className="p-5">
              <p className="text-sm text-white/70 leading-6">
                Intégration future : S3/Drive, versions, signatures, et exports automatiques (feuille / licence).
              </p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
