import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ButtonLink } from "@/components/ButtonLink";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
      {children}
    </span>
  );
}

export default async function MembreDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Démo statique : on dérive juste un nom pour le rendu.
  const displayName = id
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

  const membre = {
    id,
    nom: displayName || "Dupont Louis",
    role: "Joueur",
    categorie: "Seniors A",
    statut: "OK",
  };

  return (
    <DashboardShell title="Fiche membre">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <SpotlightCard eyebrow="PROFIL" title={membre.nom} className="p-6">
          <div className="flex flex-wrap gap-2">
            <Pill>{membre.role}</Pill>
            <Pill>{membre.categorie}</Pill>
            <Pill>Statut : {membre.statut}</Pill>
            <Pill>ID : {membre.id}</Pill>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { k: "Téléphone", v: "+33 6 00 00 00 00" },
              { k: "Email", v: "demo@gba.fr" },
              { k: "Licence", v: "OK" },
              { k: "Dossier", v: "Complet" },
            ].map((x) => (
              <div key={x.k} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs font-semibold text-white/60">{x.k}</div>
                <div className="mt-2 text-sm font-extrabold text-white/85">{x.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-extrabold">Documents</div>
            <div className="mt-3 grid gap-2">
              {[
                { t: "Pièce d’identité", s: "OK" },
                { t: "Certificat médical", s: "OK" },
                { t: "Photo", s: "À compléter" },
              ].map((d) => (
                <div key={d.t} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                  <div className="text-sm font-semibold">{d.t}</div>
                  <div className={d.s === "OK" ? "text-xs font-extrabold text-white" : "text-xs text-white/60"}>
                    {d.s}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        <aside className="space-y-4">
          <SpotlightCard eyebrow="ACTIONS" title="Rapide" className="p-6">
            <div className="grid gap-2">
              <button className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-extrabold text-white hover:bg-[#0B6FB8]">
                Envoyer un message (démo)
              </button>
              <button className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15">
                Ajouter un document (démo)
              </button>
            </div>

            <div className="mt-4">
              <ButtonLink href="/dashboard/comms" variant="secondary">
                Aller à Communication
              </ButtonLink>
            </div>
          </SpotlightCard>

          <SpotlightCard eyebrow="NAV" title="Retour" className="p-6">
            <Link href="/dashboard/membres" className="text-sm font-semibold text-white/80 hover:text-white">
              ← Liste des membres
            </Link>
          </SpotlightCard>
        </aside>
      </div>
    </DashboardShell>
  );
}
