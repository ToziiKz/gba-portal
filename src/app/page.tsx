import Image from "next/image";
import Link from "next/link";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { PitchParallax } from "@/components/PitchParallax";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Section } from "@/components/Section";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { StatsSection } from "@/components/StatsSection";
import { GallerySection } from "@/components/GallerySection";
import { CTASection } from "@/components/CTASection";
import { NewsSection } from "@/components/NewsSection";
import { PartnersSection } from "@/components/PartnersSection";
import { NextMatchSection } from "@/components/NextMatchSection";
import { TeamsSection } from "@/components/TeamsSection";
import { ui } from "@/components/ui";
import { site } from "@/lib/site";

function Marquee() {
  const items = [
    "• Fierté locale",
    "• Discipline",
    "• Famille",
    "• Ambition",
    "• Transmission",
    "• On ne lâche rien",
    "• Ensemble plus forts",
    "• Le club avant tout",
  ];

  return (
    <div className="mt-8 marquee rounded-full border border-white/10 bg-white/5">
      <div className="marquee-track px-6 py-3 text-xs font-semibold text-white/70">
        {items.concat(items).map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function LiveBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AA7FF] opacity-75"></span>
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2AA7FF]"></span>
      </span>
      GBA Portal · Intranet/CRM nouvelle génération
    </div>
  );
}

export default function Home() {
  return (
    <main className="text-white">
      {/* HERO — Immersif et impactant */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* FX background */}
        <div className="pointer-events-none absolute inset-0">
          {/* Video background (muet) */}
          <video
            className="hero-video absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#022b4a]/90" />
          <div className="absolute -top-28 left-1/2 h-[700px] w-[1200px] -translate-x-1/2 rounded-full spotlight blur-3xl breathe" />
          <PitchParallax className="absolute inset-0 pitch" />
          <div className="absolute bottom-0 left-1/2 h-px w-[1200px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>

        <Container>
          <div className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            {/* Left */}
            <div className="min-w-0">
              <div className="reveal">
                <LiveBadge />
              </div>

              <h1 className="reveal-2 mt-6 display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                {site.fullName}
                <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                  Le club. Amplifié.
                </span>
              </h1>

              <p className="reveal-3 mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Le football amateur mérite une expérience digne du pro : convocations, présences, documents,
                communication et pilotage — dans une interface qui impose le respect.
              </p>

              <div className="reveal-3 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/espace-supporters">Espace Supporters</ButtonLink>
                <ButtonLink href="/login" variant="secondary">
                  Accès staff (login)
                </ButtonLink>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "Réponses", v: "plus rapides", n: 86 },
                  { k: "Organisation", v: "plus clean", n: 128 },
                  { k: "Image", v: "plus pro", n: null },
                ].map((s) => (
                  <div
                    key={s.k}
                    className={`${ui.card.interactive} tilt rounded-2xl p-5`.trim()}
                  >
                    <div className="text-xs font-semibold text-white/60">{s.k}</div>
                    <div className="mt-2 display text-xl font-extrabold tracking-tight">
                      {s.n ? (
                        <AnimatedNumber value={s.n} prefix="+" suffix="%" />
                      ) : (
                        s.v
                      )}
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/10">
                      <div 
                        className="h-1.5 rounded-full bg-gradient-to-r from-[#005596] to-[#2AA7FF]" 
                        style={{ width: s.n ? `${Math.min(s.n, 100)}%` : '65%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Marquee />
            </div>

            {/* Right: App preview */}
            <div className="relative min-w-0 lg:justify-self-end lg:w-full lg:max-w-[440px]">
              <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-[#005596]/55 via-white/10 to-transparent blur-2xl" />
              <div className={`relative overflow-hidden rounded-[36px] p-5 ${ui.card.interactive}`.trim()}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
                      <Image src="/gba-logo.png" alt="Logo GBA" fill className="object-contain p-1" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold">Espace Supporters</div>
                      <div className="text-xs text-white/60">Actus · Matchs · Vie du club</div>
                    </div>
                  </div>
                  <div className="rounded-full bg-[#005596]/30 px-3 py-1 text-xs font-extrabold text-white ring-1 ring-white/10">
                    LIVE
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  <div className={`${ui.card.interactive} rounded-2xl p-5`.trim()}>
                    <div className="text-xs text-white/60">Prochain match</div>
                    <div className="mt-2 text-sm font-extrabold">Seniors A · vs FC Exemple</div>
                    <div className="mt-1 text-xs text-white/60">Dimanche 15:00 · Domicile</div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#005596]/20 px-3 py-1 text-xs text-white/75 border border-[#005596]/30">Billetterie</span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">Calendrier</span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75">Infos stade</span>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className={`${ui.card.interactive} rounded-2xl p-5`.trim()}>
                      <div className="text-xs text-white/60">Dernier score</div>
                      <div className="mt-2 display text-4xl font-black bg-gradient-to-r from-white to-[#2AA7FF] bg-clip-text text-transparent">2–1</div>
                      <div className="mt-2 inline-flex items-center gap-1 text-xs text-green-400">
                        <span>●</span> Victoire
                      </div>
                    </div>
                    <div className={`${ui.card.interactive} rounded-2xl p-5`.trim()}>
                      <div className="text-xs text-white/60">Actu du moment</div>
                      <div className="mt-2 text-sm font-extrabold">Tournoi jeunes</div>
                      <div className="mt-2 text-xs text-white/60">samedi · inscriptions ouvertes</div>
                    </div>
                  </div>

                  <div className={`${ui.card.interactive} rounded-2xl p-5`.trim()}>
                    <div className="text-xs text-white/60">Une seule porte, une seule histoire.</div>
                    <div className="mt-2 text-sm text-white/80 leading-6">
                      Le public vit l'émotion. Le staff pilote en privé.
                    </div>
                  </div>
                </div>

                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#005596]/45 blur-3xl" />
              </div>
            </div>
          </div>
        </Container>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-white/40">Scroll</span>
          <svg className="h-6 w-6 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* STATS — Chiffres clés animés */}
      <StatsSection />

      {/* NEWS — Dernières actualités */}
      <NewsSection />

      {/* NEXT MATCH — Countdown */}
      <NextMatchSection />

      {/* 3 ENTRÉES — signature cards */}
      <Section>
        <div className="mb-8 max-w-2xl">
          <div className="text-xs font-semibold text-white/60">ENTRER</div>
          <h2 className="mt-3 display text-2xl font-extrabold tracking-tight sm:text-4xl">Trois portes. Un seul club.</h2>
          <p className="mt-3 text-white/70 leading-7">
            Public, joueurs, staff, partenaires : chacun a son espace — avec la même exigence.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Supporters",
              desc: "Actus, calendrier, infos — l'émotion du club, côté public.",
              href: "/espace-supporters",
              tag: "Public",
              icon: "🏟️",
            },
            {
              title: "Espace Joueurs",
              desc: "Convocations, planning, dispo — mobile-first, rapide, clair.",
              href: "/espace-joueurs",
              tag: "Mobile",
              icon: "⚽",
            },
            {
              title: "Espace Partenaires",
              desc: "Soutenir un projet local — packs, visibilité, impact.",
              href: "/espace-partenaires",
              tag: "Sponsors",
              icon: "🤝",
            },
          ].map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group tilt relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/8"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#005596]/18 blur-3xl transition-all duration-500 group-hover:bg-[#2AA7FF]/25" />
              
              <div className="flex items-center gap-3">
                <span className="text-3xl">{c.icon}</span>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                  <span className="h-2 w-2 rounded-full bg-[#005596]" />
                  {c.tag}
                </div>
              </div>
              
              <div className="mt-5 display text-xl font-extrabold tracking-tight">{c.title}</div>
              <div className="mt-2 text-sm text-white/70 leading-6">{c.desc}</div>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/70 transition-colors group-hover:text-[#2AA7FF]">
                <span>Ouvrir</span>
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* TÉMOIGNAGES */}
      <TestimonialsSection />

      {/* SECTIONS — Manifeste + What's changed */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <SpotlightCard eyebrow="MANIFESTE">
            <p className="mt-1 display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              « Combatif sur le terrain.
              <span className="text-white/70"> Solidaire en dehors.</span> »
            </p>
            <p className="mt-4 text-sm text-white/70 leading-6">
              Une plateforme pensée pour faire grandir le club : plus d'organisation, plus de cohésion,
              plus de fierté.
            </p>
            <div className="mt-8 flex gap-3">
              <ButtonLink href="/espace-partenaires">Espace Partenaires</ButtonLink>
              <ButtonLink href="/a-propos" variant="secondary">
                L'histoire du club
              </ButtonLink>
            </div>
          </SpotlightCard>

          <SpotlightCard eyebrow="CE QUE ÇA CHANGE">
            <div className="mt-2 grid gap-3">
              {[
                { t: "Le message arrive.", d: "Convocations et rappels propres, sans dispersion.", icon: "✉️" },
                { t: "La réponse tombe.", d: "Présences claires, décisions rapides.", icon: "✅" },
                { t: "Le club inspire.", d: "Une image pro pour joueurs, parents, partenaires.", icon: "⭐" },
              ].map((x) => (
                <div key={x.t} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="text-2xl">{x.icon}</span>
                  <div>
                    <div className="text-sm font-extrabold">{x.t}</div>
                    <div className="mt-1 text-sm text-white/70 leading-6">{x.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </Section>

      {/* GALERIE */}
      <GallerySection />

      {/* TEAMS */}
      <TeamsSection />

      {/* FEATURE GRID */}
      <Section>
        <div className="mb-10 max-w-2xl">
          <h2 className="display text-2xl font-extrabold tracking-tight sm:text-4xl">Une stack club complète</h2>
          <p className="mt-3 text-white/80 leading-7">
            Des modules pensés pour le quotidien du club — et des écrans signature qui donnent le sentiment "pro".
          </p>
        </div>
        <FeatureGrid />
      </Section>

      {/* PARTNERS */}
      <PartnersSection />

      {/* CTA FINAL */}
      <CTASection />
    </main>
  );
}
