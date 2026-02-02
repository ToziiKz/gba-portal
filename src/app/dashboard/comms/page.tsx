import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ButtonLink } from "@/components/ButtonLink";
import { ui } from "@/components/ui";

function AudienceChip({ label, tone = "base" }: { label: string; tone?: "base" | "brand" }) {
  return (
    <span
      className={
        tone === "brand"
          ? "rounded-full bg-brand-500/20 px-3 py-1 text-xs font-extrabold text-white"
          : "rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80"
      }
    >
      {label}
    </span>
  );
}

export default function CommsPage() {
  return (
    <DashboardShell title="Communication">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* Composer */}
        <SpotlightCard eyebrow="CRÉER" title="Annonce / message ciblé" className="p-6">
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/60">Type</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <AudienceChip label="Annonce" tone="brand" />
                  <AudienceChip label="Message ciblé" />
                  <AudienceChip label="Alerte" />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/60">Canal</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <AudienceChip label="WhatsApp" tone="brand" />
                  <AudienceChip label="Email" />
                  <AudienceChip label="In-app" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-white/60">Audience</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <AudienceChip label="Seniors A" tone="brand" />
                <AudienceChip label="U15" />
                <AudienceChip label="Parents" />
                <AudienceChip label="Bureau" />
                <AudienceChip label="Staff" />
              </div>
              <div className="mt-2 text-xs text-white/60">(démo) filtrage par équipe/catégorie/rôle</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-white/60">Message</div>
              <div className="mt-2 text-sm text-white/85 leading-6">
                <b>Entraînement maintenu</b> — rendez-vous 18:45 au stade. Pensez aux gourdes.
                <br />
                Merci de confirmer votre présence.
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button className={ui.button.ghost}>Modifier</button>
                <button className={ui.button.secondary}>Aperçu</button>
                <button className={ui.button.primary}>Envoyer (démo)</button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/60">Planification</div>
                <div className="mt-2 text-sm font-extrabold">Maintenant</div>
                <div className="mt-1 text-xs text-white/60">ou programmer (J-1 / H-2)</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs font-semibold text-white/60">Objectif</div>
                <div className="mt-2 text-sm font-extrabold">Réponse rapide</div>
                <div className="mt-1 text-xs text-white/60">moins de messages, plus de clarté</div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Side */}
        <aside className="space-y-4">
          <SpotlightCard eyebrow="APERÇU" title="Rendu mobile" className="p-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-white/60">GBA · Communication</div>
              <div className="mt-2 text-sm font-extrabold">Entraînement maintenu</div>
              <div className="mt-2 text-sm text-white/80 leading-6">
                RDV 18:45 au stade. Pensez aux gourdes. Merci de confirmer.
              </div>
              <div className="mt-4 flex gap-2">
                <button className="rounded-full bg-brand-500/20 px-4 py-2 text-xs font-extrabold text-white">
                  OK
                </button>
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/80">
                  Incertain
                </button>
              </div>
            </div>
            <div className="mt-4 text-xs text-white/60">(démo) boutons de réponse + stats</div>
          </SpotlightCard>

          <SpotlightCard eyebrow="HISTORIQUE" title="Dernières communications" className="p-6">
            <div className="space-y-2">
              {[
                { t: "Convocation match", d: "Seniors A · envoyé il y a 2h" },
                { t: "Info entraînement", d: "U15 · hier" },
                { t: "Rappel licence", d: "Bureau · lundi" },
              ].map((x) => (
                <div key={x.t} className={`${ui.card.interactive} px-4 py-3`.trim()}>
                  <div className="text-sm font-extrabold">{x.t}</div>
                  <div className="mt-1 text-xs text-white/60">{x.d}</div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link href="/dashboard" className={ui.link.underline}>
                Retour au dashboard →
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard eyebrow="NEXT" title="À brancher" className="p-6">
            <ul className="space-y-2 text-sm text-white/75">
              <li>• Templates (convoc, annulation, rappel)</li>
              <li>• Tracking réponses + relances automatiques</li>
              <li>• Logs + audit (qui a reçu quoi)</li>
            </ul>
            <div className="mt-4">
              <ButtonLink href="/dashboard/convocations" variant="secondary">
                Voir Convocations
              </ButtonLink>
            </div>
          </SpotlightCard>
        </aside>
      </div>
    </DashboardShell>
  );
}
