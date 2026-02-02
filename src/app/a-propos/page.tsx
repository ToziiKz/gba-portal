import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/lib/site";

const timeline = [
  { year: "1979", title: "Naissance du club", desc: "Création du groupement par des passionnés de la vallée." },
  { year: "1995", title: "Nouveau stade", desc: "Inauguration des installations actuelles." },
  { year: "2010", title: "École de foot", desc: "Lancement de la formation jeunes structurée." },
  { year: "2024", title: "GBA Portal", desc: "Digitalisation complète de la gestion du club." },
];

const values = [
  { icon: "💪", title: "Combativité", desc: "Ne jamais rien lâcher, sur le terrain comme en dehors." },
  { icon: "🤝", title: "Solidarité", desc: "Un pour tous, tous pour un. Le collectif avant l'individu." },
  { icon: "🌱", title: "Formation", desc: "Faire grandir les jeunes, leur transmettre la passion." },
  { icon: "❤️", title: "Ancrage local", desc: "Fiers de nos racines, acteurs de notre territoire." },
];

export default function AboutPage() {
  return (
    <main className="text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005596]/30 blur-3xl" />
        </div>

        <Container>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#005596]" />
              DEPUIS 1979
            </div>
            
            <h1 className="mt-6 display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              L'histoire du
              <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                {site.fullName}
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              Plus de 45 ans de passion, de matchs, de victoires et de défaites. 
              Une communauté soudée au cœur de la vallée de la Bruche.
            </p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Un club né de la passion
            </h2>
            <div className="mt-6 space-y-4 text-white/70 leading-relaxed">
              <p>
                En 1979, une poignée de passionnés de football décident de créer le Groupement Bruche Ackerland. 
                L'idée : rassembler les forces vives des villages de la vallée autour d'un projet commun.
              </p>
              <p>
                Depuis, le club a grandi. Des U7 aux Seniors, en passant par les équipes féminines, 
                le GBA accueille aujourd'hui plus de 250 licenciés chaque saison.
              </p>
              <p>
                Mais au-delà des chiffres, c'est une famille. Des bénévoles qui préparent le terrain, 
                des parents qui encouragent depuis les tribunes, des joueurs qui donnent tout.
              </p>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/espace-supporters">Suivre le club</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Nous rejoindre</ButtonLink>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="relative h-24 w-24 mx-auto overflow-hidden rounded-2xl bg-white">
                  <Image src="/gba-logo.png" alt="Logo GBA" fill className="object-contain p-2" />
                </div>
                <div className="mt-4 text-lg font-semibold text-white/60">Photo du club</div>
                <div className="text-sm text-white/40">Équipe 2024-2025</div>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#005596]/20 blur-3xl" />
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <div className="mb-10 text-center">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Les grandes dates
          </h2>
          <p className="mt-3 text-white/60 max-w-xl mx-auto">
            45 ans d'histoire, de défis et de réussites.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-[#005596] via-[#2AA7FF] to-transparent hidden lg:block" />

          <div className="grid gap-8 lg:gap-12">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative grid gap-6 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                <div className={`${i % 2 === 0 ? "lg:text-right" : "lg:col-start-2"}`}>
                  <div className="inline-flex items-center gap-3">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#005596] to-[#2AA7FF] text-xl font-black text-white shadow-lg shadow-[#005596]/30">
                      {item.year}
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-white">{item.title}</h3>
                  <p className="mt-2 text-white/60 max-w-md">{item.desc}</p>
                </div>
                
                {/* Center dot */}
                <div className="absolute left-1/2 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-[#2AA7FF] ring-4 ring-[#022b4a] lg:block" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <div className="mb-10 max-w-2xl">
          <h2 className="display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nos valeurs
          </h2>
          <p className="mt-3 text-white/60">
            Ce qui nous rassemble et nous fait avancer.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:border-white/20 hover:bg-white/8"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#005596]/20 blur-2xl transition-all group-hover:bg-[#2AA7FF]/25" />
              
              <div className="relative">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-extrabold text-white">{value.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <SpotlightCard eyebrow="REJOINDRE L'AVENTURE" className="p-10 sm:p-14 text-center">
          <h2 className="display text-3xl font-black tracking-tight sm:text-4xl">
            Envie de faire partie du club ?
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            Joueur, bénévole, partenaire — chacun a sa place au GBA. Contactez-nous pour en savoir plus.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">Nous contacter</ButtonLink>
            <ButtonLink href="/espace-partenaires" variant="secondary">Devenir partenaire</ButtonLink>
          </div>
        </SpotlightCard>
      </Section>
    </main>
  );
}
