import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/lib/site";

const packs = [
  {
    name: "Bronze",
    price: "300€",
    period: "/saison",
    color: "from-orange-700 to-orange-900",
    borderColor: "border-orange-700/30",
    bgColor: "bg-orange-700/10",
    textColor: "text-orange-400",
    features: [
      "Logo sur le site du club",
      "Mention réseaux sociaux (1x/mois)",
      "Invitation événements club",
      "Certificat partenaire",
    ],
    cta: "Devenir Bronze",
    popular: false,
  },
  {
    name: "Argent",
    price: "600€",
    period: "/saison",
    color: "from-gray-400 to-gray-600",
    borderColor: "border-gray-400/30",
    bgColor: "bg-gray-400/10",
    textColor: "text-gray-300",
    features: [
      "Tout le pack Bronze +",
      "Panneau publicitaire au stade",
      "Logo sur les convocations",
      "Mention réseaux sociaux (2x/mois)",
      "Place VIP matchs à domicile",
    ],
    cta: "Devenir Argent",
    popular: false,
  },
  {
    name: "Or",
    price: "1200€",
    period: "/saison",
    color: "from-yellow-500 to-yellow-700",
    borderColor: "border-yellow-500/40",
    bgColor: "bg-yellow-500/15",
    textColor: "text-yellow-400",
    features: [
      "Tout le pack Argent +",
      "Logo sur les maillots d'entraînement",
      "Vidéo de présentation dédiée",
      "Campagne réseaux personnalisée",
      "Accès VIP tous les matchs",
      "Événement privé annuel",
    ],
    cta: "Devenir Or",
    popular: true,
  },
  {
    name: "Platine",
    price: "Sur mesure",
    period: "",
    color: "from-cyan-400 to-blue-600",
    borderColor: "border-cyan-400/40",
    bgColor: "bg-cyan-400/15",
    textColor: "text-cyan-400",
    features: [
      "Partenariat premium personnalisé",
      "Logo sur maillots officiels",
      "Naming d'une équipe possible",
      "Co-branding événements majeurs",
      "Reportage vidéo complet",
      "Relation privilégiée avec le club",
    ],
    cta: "Nous contacter",
    popular: false,
  },
];

const benefits = [
  {
    icon: "👁️",
    title: "Visibilité locale",
    desc: "Votre marque vue par des centaines de familles chaque week-end.",
  },
  {
    icon: "🤝",
    title: "Engagement RSE",
    desc: "Soutenez le sport amateur et la jeunesse locale.",
  },
  {
    icon: "📣",
    title: "Communication",
    desc: "Bénéficiez de notre audience sur les réseaux sociaux.",
  },
  {
    icon: "🎯",
    title: "Réseau",
    desc: "Rejoignez un réseau de partenaires locaux engagés.",
  },
];

const currentPartners = [
  { name: "Boulangerie Martin", tier: "or" },
  { name: "Garage Dupont", tier: "argent" },
  { name: "Électricité Schneider", tier: "argent" },
  { name: "Coiffure Sophie", tier: "bronze" },
  { name: "Pizza Roma", tier: "bronze" },
  { name: "Menuiserie Weber", tier: "bronze" },
];

export default function EspacePartenaires() {
  return (
    <main className="text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-gradient-to-br from-yellow-500/20 via-[#005596]/20 to-transparent blur-3xl" />
        </div>

        <Container>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-xs font-semibold text-yellow-400">
              <span className="h-2 w-2 rounded-full bg-yellow-500" />
              ESPACE PARTENAIRES
            </div>
            
            <h1 className="mt-6 display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Devenez partenaire.
              <span className="block bg-gradient-to-r from-yellow-400 via-white to-yellow-400 bg-clip-text text-transparent">
                Soutenez un projet qui rassemble.
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              Le {site.fullName} est plus qu'un club de football. C'est une communauté de 250+ licenciés, 
              des centaines de familles, et un ancrage local fort depuis plus de 45 ans.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="#packs">Voir les packs</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Nous contacter</ButtonLink>
            </div>

            {/* Quick stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: "250+", label: "Licenciés" },
                { value: "500+", label: "Familles touchées" },
                { value: "12", label: "Équipes" },
                { value: "45", label: "Ans d'histoire" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="display text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <Section>
        <div className="mb-10 text-center">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pourquoi devenir partenaire ?
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:border-white/20 hover:bg-white/8"
            >
              <span className="text-4xl">{benefit.icon}</span>
              <h3 className="mt-4 font-extrabold text-white">{benefit.title}</h3>
              <p className="mt-2 text-sm text-white/60">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Packs */}
      <Section id="packs">
        <div className="mb-12 text-center">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nos formules partenariat
          </h2>
          <p className="mt-3 text-white/60 max-w-lg mx-auto">
            Choisissez la formule qui correspond à vos objectifs et votre budget.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {packs.map((pack) => (
            <div
              key={pack.name}
              className={`relative overflow-hidden rounded-3xl border ${pack.borderColor} ${pack.bgColor} p-6 transition-all duration-300 hover:scale-[1.02] ${
                pack.popular ? "ring-2 ring-yellow-500/50" : ""
              }`}
            >
              {pack.popular && (
                <div className="absolute -right-8 top-6 rotate-45 bg-yellow-500 px-10 py-1 text-xs font-bold text-black">
                  POPULAIRE
                </div>
              )}

              <div className={`inline-flex rounded-full bg-gradient-to-r ${pack.color} px-3 py-1 text-xs font-bold text-white`}>
                {pack.name}
              </div>

              <div className="mt-4">
                <span className="display text-4xl font-black text-white">{pack.price}</span>
                <span className="text-white/50">{pack.period}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-white/70">
                    <span className={pack.textColor}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-6 block rounded-xl py-3 text-center text-sm font-extrabold transition-all ${
                  pack.popular
                    ? "bg-yellow-500 text-black hover:bg-yellow-400"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {pack.cta}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Current partners */}
      <Section>
        <div className="mb-10 text-center">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ils nous font déjà confiance
          </h2>
          <p className="mt-3 text-white/60">
            Merci à nos partenaires pour leur soutien précieux.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {currentPartners.map((partner, i) => {
            const tierColors = {
              or: "border-yellow-500/30 bg-yellow-500/10",
              argent: "border-gray-400/30 bg-gray-400/10",
              bronze: "border-orange-700/30 bg-orange-700/10",
            };
            return (
              <div
                key={i}
                className={`rounded-2xl border ${tierColors[partner.tier as keyof typeof tierColors]} px-6 py-4 text-center transition-all hover:scale-105`}
              >
                <div className="text-sm font-semibold text-white/80">{partner.name}</div>
                <div className={`mt-1 text-xs capitalize ${
                  partner.tier === "or" ? "text-yellow-400" :
                  partner.tier === "argent" ? "text-gray-300" : "text-orange-400"
                }`}>
                  Partenaire {partner.tier}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Visibility */}
      <Section>
        <SpotlightCard eyebrow="VISIBILITÉ" className="p-8 sm:p-12">
          <h2 className="display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Où serez-vous visible ?
          </h2>
          
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "👕", title: "Maillots", desc: "Entraînement ou officiel selon formule" },
              { icon: "🏟️", title: "Stade", desc: "Panneaux bord de terrain" },
              { icon: "📱", title: "Digital", desc: "Site web, réseaux sociaux, app" },
              { icon: "🎉", title: "Événements", desc: "Tournois, fêtes, remises" },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <span className="text-3xl">{item.icon}</span>
                <div className="mt-2 font-semibold text-white">{item.title}</div>
                <div className="mt-1 text-xs text-white/50">{item.desc}</div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 via-[#005596]/10 to-transparent p-8 sm:p-12 text-center">
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-yellow-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
          
          <div className="relative">
            <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Prêt à rejoindre l'aventure ?
            </h2>
            <p className="mt-4 text-white/70 max-w-xl mx-auto">
              Contactez-nous pour discuter de vos objectifs et trouver la formule qui vous correspond.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact">Nous contacter</ButtonLink>
              <ButtonLink href="/a-propos" variant="secondary">Découvrir le club</ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
