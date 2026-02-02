"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ui } from "@/components/ui";
import { useTeam } from "@/components/dashboard/useTeam";

const items = [
  { label: "Aperçu", href: "/dashboard" },
  { label: "Membres", href: "/dashboard/membres" },
  { label: "Planning", href: "/dashboard/planning" },
  { label: "Matchs", href: "/dashboard/matchs" },
  { label: "Convocations", href: "/dashboard/convocations" },
  { label: "Documents", href: "/dashboard/documents" },
  { label: "Comms", href: "/dashboard/comms" },
];

export function DashboardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { team, role } = useTeam();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#022B4A] text-white">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[260px_1fr]">
        <aside className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="mb-5">
            <div className="text-xs text-white/60">Espace staff</div>
            <div className="text-base font-extrabold tracking-tight">{site.fullName}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {role ? (
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">
                  Rôle : {role}
                </span>
              ) : null}
              {team ? (
                <span className="rounded-full bg-brand-500/20 px-3 py-1 text-[11px] font-extrabold text-white">
                  Équipe : {team}
                </span>
              ) : null}
            </div>
          </div>

          <nav className="space-y-1">
            {items.map((it) => {
              const active = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={
                    active
                      ? `block rounded-2xl bg-white/10 px-3 py-2 text-sm font-extrabold text-white ring-1 ring-white/10 ${ui.transition.base} ${ui.focus.ring}`
                      : `block rounded-2xl px-3 py-2 ${ui.link.text} ${ui.transition.base} ${ui.focus.ring} hover:bg-white/10`
                  }
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold text-white/80">Conseil</div>
            <p className="mt-2 text-xs leading-5 text-white/65">
              L’objectif est de rendre la gestion du club “zéro friction”. On commence par 2–3 modules,
              puis on déroule.
            </p>
          </div>
        </aside>

        <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
          <div className="flex flex-col gap-3 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <div className="text-xs text-white/60">Dashboard</div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                <div className="h-2 w-2 rounded-full bg-brand-500" />
                <span className="text-xs font-semibold text-white/70">Mode démo</span>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15">
                  Ajouter
                </button>
                <button className="rounded-full bg-brand-500 px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0B6FB8]">
                  Action rapide
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">{children}</div>
        </section>
      </div>
    </div>
  );
}
