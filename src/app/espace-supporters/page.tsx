import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/lib/site";

const upcomingMatches = [
  { date: "Dim 02/02", time: "15:00", team: "Seniors A", opponent: "FC Exemple", location: "Domicile", status: "À venir" },
  { date: "Sam 08/02", time: "14:00", team: "U15", opponent: "AS Démo", location: "Extérieur", status: "À venir" },
  { date: "Dim 09/02", time: "15:00", team: "Seniors B", opponent: "US Test", location: "Domicile", status: "À venir" },
];

const latestResults = [
  { team: "Seniors A", score: "2-1", opponent: "FC Rival", result: "Victoire" },
  { team: "U17", score: "1-1", opponent: "AS Junior", result: "Nul" },
  { team: "Seniors B", score: "0-2", opponent: "RC Voisin", result: "Défaite" },
];

const news = [
  { title: "Victoire éclatante des Seniors A", date: "2 Fév", category: "Match" },
  { title: "Tournoi U13 : inscriptions ouvertes", date: "1 Fév", category: "Jeunes" },
  { title: "Nouveau partenaire : Boulangerie Martin", date: "30 Jan", category: "Club" },
  { title: "Stage gardiens pendant les vacances", date: "28 Jan", category: "Formation" },
];

export default function EspaceSupporters() {
  return (
    <main className="text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005596]/30 blur-3xl" />
        </div>

        <Container>
          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#2AA7FF]" />
              ESPACE SUPPORTERS
            </div>
            
            <h1 className="mt-5 display text-4xl font-black tracking-tight sm:text-5xl">
              Le club,
              <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                côté émotion.
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Suivez le {site.fullName} au quotidien : actualités, calendrier des matchs, 
              résultats et vie du club. L'émotion du football amateur, en direct.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#calendrier">Voir le calendrier</ButtonLink>
              <ButtonLink href="/espace-partenaires" variant="secondary">Devenir partenaire</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick stats */}
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "⚽", value: "12", label: "Équipes", sub: "Des U7 aux Seniors" },
            { icon: "🏆", value: "2ème", label: "Classement", sub: "Seniors A - District" },
            { icon: "📅", value: "3", label: "Matchs", sub: "Cette semaine" },
            { icon: "👥", value: "250+", label: "Licenciés", sub: "Saison 2024-25" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{stat.icon}</span>
                <div>
                  <div className="display text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-sm font-semibold text-white/80">{stat.label}</div>
                  <div className="text-xs text-white/50">{stat.sub}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Main content grid */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Upcoming matches */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="display text-2xl font-extrabold" id="calendrier">Prochains matchs</h2>
              <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                Voir tout →
              </Link>
            </div>
            
            <div className="space-y-3">
              {upcomingMatches.map((match, i) => (
                <div
                  key={i}
                  className="group flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
                >
                  <div className="text-center min-w-[80px]">
                    <div className="text-xs text-white/50">{match.date}</div>
                    <div className="text-lg font-extrabold text-[#2AA7FF]">{match.time}</div>
                  </div>
                  
                  <div className="h-10 w-px bg-white/10 hidden sm:block" />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-white">{match.team}</span>
                      <span className="text-white/40">vs</span>
                      <span className="font-semibold text-white/80">{match.opponent}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-white/50">
                      <span className={match.location === "Domicile" ? "text-green-400" : "text-orange-400"}>
                        ●
                      </span>
                      {match.location}
                    </div>
                  </div>

                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
                    {match.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Latest results */}
            <SpotlightCard eyebrow="DERNIERS RÉSULTATS" className="p-5">
              <div className="space-y-3 mt-2">
                {latestResults.map((result, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">{result.team}</div>
                      <div className="text-xs text-white/50">vs {result.opponent}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-extrabold text-white">{result.score}</div>
                      <div className={`text-xs font-semibold ${
                        result.result === "Victoire" ? "text-green-400" :
                        result.result === "Nul" ? "text-yellow-400" : "text-red-400"
                      }`}>
                        {result.result}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Quick links */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-semibold text-white/50 mb-4">LIENS RAPIDES</div>
              <div className="space-y-2">
                {[
                  { icon: "🏟️", label: "Accès stade", href: "#" },
                  { icon: "📸", label: "Galerie photos", href: "#" },
                  { icon: "📧", label: "Newsletter", href: "#" },
                  { icon: "🛒", label: "Boutique (bientôt)", href: "#" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/70 transition-all hover:bg-white/5 hover:text-white"
                  >
                    <span>{link.icon}</span>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* News section */}
      <Section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="display text-2xl font-extrabold">Dernières actus</h2>
          <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">
            Toutes les actus →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((article, i) => (
            <Link
              key={i}
              href="#"
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="rounded-full bg-[#005596]/20 px-2 py-0.5 text-xs font-semibold text-[#2AA7FF]">
                  {article.category}
                </span>
                <span className="text-xs text-white/40">{article.date}</span>
              </div>
              <h3 className="font-extrabold text-white text-sm leading-snug group-hover:text-[#2AA7FF] transition-colors">
                {article.title}
              </h3>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#005596]/20 via-white/5 to-transparent p-8 sm:p-12 text-center">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
          <div className="relative">
            <h2 className="display text-2xl font-extrabold sm:text-3xl">Restez connectés</h2>
            <p className="mt-3 text-white/60 max-w-md mx-auto">
              Suivez-nous sur les réseaux sociaux pour ne rien manquer de l'actualité du club.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href="#">Facebook</ButtonLink>
              <ButtonLink href="#" variant="secondary">Instagram</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Note */}
      <Section>
        <div className="text-center text-sm text-white/40">
          <p>Les écrans "Staff / Dashboard" nécessitent une connexion.</p>
          <Link href="/login" className="text-white/60 hover:text-white underline">
            Accès staff →
          </Link>
        </div>
      </Section>
    </main>
  );
}
