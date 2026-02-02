import Link from "next/link";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { ui } from "@/components/ui";

const modules = [
  { name: "Dashboard", desc: "Vue d'ensemble, KPIs, prochains matchs, alertes.", href: "/dashboard", status: "demo" },
  { name: "Membres", desc: "Fiches, statuts, licences, documents.", href: "/dashboard/membres", status: "demo" },
  { name: "Planning", desc: "Entraînements, présences, relances.", href: "/dashboard/planning", status: "demo" },
  { name: "Matchs", desc: "Calendrier + fiche match (prépa, compo, checklist).", href: "/dashboard/matchs", status: "demo" },
  { name: "Convocations", desc: "Workflow + confirmations.", href: "/dashboard/convocations", status: "demo" },
  { name: "Documents", desc: "Bibliothèque du club.", href: "/dashboard/documents", status: "demo" },
  { name: "Comms", desc: "Annonces & messages ciblés.", href: "/dashboard/comms", status: "demo" },
];

export default function ModulesPage() {
  return (
    <main className="bg-[#022B4A] text-white">
      <Section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Modules</h1>
            <p className="mt-3 max-w-2xl text-white/70">
              Les briques clés du CRM/intranet. On peut les livrer progressivement.
            </p>
          </div>
          <ButtonLink href="/login" variant="ghost" className="px-5 py-3 text-sm">
            Accéder (login)
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Link
              key={m.name}
              href={m.href}
              className={`${ui.card.interactive} ${ui.focus.ring} p-6`.trim()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-extrabold text-white">{m.name}</div>
                <div className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/70">
                  {m.status}
                </div>
              </div>
              <div className="mt-2 text-sm leading-6 text-white/65">{m.desc}</div>
              <div className="mt-4 text-xs font-semibold text-white/70">Ouvrir →</div>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
