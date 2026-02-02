import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { SpotlightCard } from "@/components/SpotlightCard";

const features = [
  {
    icon: "📱",
    title: "Convocations instantanées",
    desc: "Reçois ta convocation, confirme en 1 tap. Pas de SMS à chercher, pas d'appel à faire.",
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    icon: "📅",
    title: "Ton planning perso",
    desc: "Matchs, entraînements, événements — tout synchronisé avec ton calendrier.",
    color: "from-purple-500/20 to-pink-500/10",
  },
  {
    icon: "✅",
    title: "Disponibilités",
    desc: "Indique tes dispos pour les prochaines semaines. Le coach sait sur qui compter.",
    color: "from-green-500/20 to-emerald-500/10",
  },
  {
    icon: "📁",
    title: "Documents",
    desc: "Certificat médical, licence, règlement — tout au même endroit.",
    color: "from-orange-500/20 to-yellow-500/10",
  },
  {
    icon: "💬",
    title: "Messages du club",
    desc: "Infos officielles, annonces, rappels — directement dans l'app.",
    color: "from-red-500/20 to-rose-500/10",
  },
  {
    icon: "📊",
    title: "Tes stats",
    desc: "Matchs joués, présences, progression — ton historique au club.",
    color: "from-indigo-500/20 to-violet-500/10",
  },
];

const steps = [
  { num: "1", title: "Tu reçois une notif", desc: "Convocation pour dimanche 15h" },
  { num: "2", title: "Tu ouvres l'app", desc: "Détails du match, lieu, heure" },
  { num: "3", title: "Tu confirmes", desc: "Un tap : Présent / Absent" },
  { num: "4", title: "C'est terminé", desc: "Le coach est informé instantanément" },
];

export default function EspaceJoueurs() {
  return (
    <main className="text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[#005596]/30 blur-3xl" />
        </div>

        <Container>
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#2AA7FF]" />
                ESPACE JOUEURS
              </div>
              
              <h1 className="mt-6 display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Zéro friction.
                <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                  Tu confirmes, tu joues.
                </span>
              </h1>
              
              <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-xl">
                Convocations, planning, dispo — tout ce dont un joueur a besoin, 
                accessible en 2 secondes depuis ton téléphone.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/login">Se connecter</ButtonLink>
                <ButtonLink href="#demo" variant="secondary">Voir la démo</ButtonLink>
              </div>

              {/* Quick stats */}
              <div className="mt-10 grid grid-cols-3 gap-4">
                {[
                  { value: "2s", label: "Pour confirmer" },
                  { value: "100%", label: "Mobile" },
                  { value: "0", label: "Paperasse" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="display text-2xl font-black text-[#2AA7FF]">{stat.value}</div>
                    <div className="text-xs text-white/50">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Phone mockup */}
            <div className="relative lg:justify-self-center">
              <div className="absolute -inset-4 rounded-[60px] bg-gradient-to-br from-[#2AA7FF]/30 via-[#005596]/20 to-transparent blur-2xl" />
              
              {/* Phone frame */}
              <div className="relative mx-auto w-[280px] sm:w-[320px]">
                <div className="rounded-[40px] border-4 border-white/10 bg-[#0a1628] p-3 shadow-2xl shadow-black/50">
                  {/* Notch */}
                  <div className="mx-auto mb-3 h-6 w-24 rounded-full bg-black" />
                  
                  {/* Screen content */}
                  <div className="space-y-3 rounded-[28px] bg-gradient-to-b from-[#022b4a] to-[#011824] p-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold text-white">Mes convocations</div>
                      <div className="h-8 w-8 rounded-full bg-white/10" />
                    </div>

                    {/* Convocation card */}
                    <div className="rounded-2xl border border-[#2AA7FF]/30 bg-[#2AA7FF]/10 p-4">
                      <div className="flex items-center gap-2 text-xs text-[#2AA7FF]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AA7FF] opacity-75"></span>
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2AA7FF]"></span>
                        </span>
                        NOUVELLE
                      </div>
                      <div className="mt-2 font-bold text-white">Match Seniors A</div>
                      <div className="mt-1 text-xs text-white/60">Dimanche 15:00 · Domicile</div>
                      <div className="mt-1 text-xs text-white/60">vs FC Exemple</div>
                      
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <button className="rounded-xl bg-green-500 py-2.5 text-xs font-bold text-white">
                          ✓ Présent
                        </button>
                        <button className="rounded-xl bg-white/10 py-2.5 text-xs font-semibold text-white/70">
                          ✗ Absent
                        </button>
                      </div>
                    </div>

                    {/* Other items */}
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="text-xs text-white/50">Entraînement</div>
                      <div className="mt-1 text-sm font-semibold text-white">Mardi 19:00</div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-[10px] text-green-400">Confirmé</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="text-xs text-white/50">Prochain match</div>
                      <div className="mt-1 text-sm font-semibold text-white">Sam 08/02 · Extérieur</div>
                    </div>
                  </div>

                  {/* Home indicator */}
                  <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <Section id="demo">
        <div className="mb-12 text-center">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Comment ça marche ?
          </h2>
          <p className="mt-3 text-white/60 max-w-lg mx-auto">
            4 étapes. 10 secondes. Terminé.
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-gradient-to-b from-[#2AA7FF] via-[#005596] to-transparent lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:border-white/20 hover:bg-white/8"
              >
                {/* Number */}
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#2AA7FF] to-[#005596] text-xl font-black text-white shadow-lg shadow-[#2AA7FF]/20">
                  {step.num}
                </div>
                
                <h3 className="font-extrabold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-white/60">{step.desc}</p>

                {/* Arrow */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-white/30 lg:block">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Features grid */}
      <Section>
        <div className="mb-12 max-w-2xl">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tout ce dont tu as besoin
          </h2>
          <p className="mt-3 text-white/60">
            Une interface pensée pour le terrain, pas pour les réunions.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
            >
              <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${feature.color} blur-2xl transition-all group-hover:scale-150`} />
              
              <div className="relative">
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 font-extrabold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonial */}
      <Section>
        <SpotlightCard eyebrow="TÉMOIGNAGE" className="p-8 sm:p-12 text-center">
          <blockquote className="display text-2xl font-extrabold leading-tight sm:text-3xl max-w-3xl mx-auto">
            "Avant, on passait 2 heures à appeler tout le monde pour savoir qui venait. 
            <span className="text-white/60"> Maintenant c'est réglé en 5 minutes.</span>"
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#005596] to-[#2AA7FF] font-bold text-white">
              TM
            </div>
            <div className="text-left">
              <div className="font-semibold text-white">Thomas M.</div>
              <div className="text-sm text-white/50">Coach Seniors A</div>
            </div>
          </div>
        </SpotlightCard>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2AA7FF]/20 via-[#005596]/10 to-transparent p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
          
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Prêt à simplifier ta vie de joueur ?
              </h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                Connecte-toi avec ton compte club et accède à toutes tes infos en un instant.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href="/login">Se connecter</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">Demander un accès</ButtonLink>
              </div>
            </div>

            <div className="lg:text-right">
              <div className="inline-flex flex-col gap-3 text-left">
                {[
                  "✓ Gratuit pour tous les joueurs",
                  "✓ Fonctionne sur tous les téléphones",
                  "✓ Pas d'app à installer",
                  "✓ Données sécurisées",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
