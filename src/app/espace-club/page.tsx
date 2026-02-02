import { cookies } from "next/headers";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { SpotlightCard } from "@/components/SpotlightCard";

export default async function EspaceClub() {
  const cookieStore = await cookies();
  const role = cookieStore.get("gba_role")?.value;
  const team = cookieStore.get("gba_team")?.value;

  const allowed = role === "admin" || (role === "coach" && team);

  return (
    <main className="text-white">
      <Section>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <SpotlightCard eyebrow="ESPACE STAFF" title="Accès réservé" className="p-8 sm:p-10">
            <p className="mt-3 text-white/75 leading-7">
              Cet espace est réservé aux coachs et dirigeants.
              Un coach n’accède qu’à <b>son</b> équipe (effectif, planning, matchs, convocations).
            </p>

            {allowed ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/dashboard">Entrer dans le dashboard</ButtonLink>
                <ButtonLink href="/dashboard/membres" variant="secondary">
                  Voir mon effectif
                </ButtonLink>
              </div>
            ) : (
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/login">Se connecter (staff)</ButtonLink>
                <ButtonLink href="/espace-supporters" variant="secondary">
                  Continuer côté public
                </ButtonLink>
              </div>
            )}

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-semibold text-white/60">Mode démo</div>
              <p className="mt-2 text-sm text-white/70 leading-6">
                Pour tester : passe par <b>Login</b>, choisis un rôle <b>Coach</b> et une équipe.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard eyebrow="PRINCIPE" title="Sécurité & clarté" className="p-8 sm:p-10">
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>• Public : supporters / partenaires</li>
              <li>• Joueurs : infos perso (convoc/planning) selon les droits</li>
              <li>• Coach : uniquement son équipe</li>
              <li>• Bureau/Admin : accès total</li>
            </ul>
          </SpotlightCard>
        </div>
      </Section>
    </main>
  );
}
