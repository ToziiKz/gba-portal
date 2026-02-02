import { Section } from "@/components/Section";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export default function ContactPage() {
  return (
    <main className="text-white">
      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Left - Contact info */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#2AA7FF]" />
              CONTACT
            </div>
            
            <h1 className="mt-5 display text-4xl font-black tracking-tight sm:text-5xl">
              Parlons de
              <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                votre projet
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-xl">
              Une question sur le portail ? Envie de devenir partenaire ? 
              Besoin d'infos sur le club ? On est là.
            </p>

            <div className="mt-10 space-y-6">
              {[
                {
                  icon: "📍",
                  title: "Adresse",
                  content: "Stade Municipal, 67xxx Alsace",
                  sub: "Vallée de la Bruche",
                },
                {
                  icon: "📧",
                  title: "Email",
                  content: "contact@gba-foot.fr",
                  sub: "Réponse sous 24-48h",
                },
                {
                  icon: "📱",
                  title: "Réseaux sociaux",
                  content: "@gba_foot",
                  sub: "Facebook · Instagram",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
                >
                  <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#005596]/30 to-[#2AA7FF]/10 text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">{item.title}</div>
                    <div className="mt-1 text-base text-white/80">{item.content}</div>
                    <div className="mt-1 text-xs text-white/50">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <SpotlightCard eyebrow="FORMULAIRE" className="p-8 sm:p-10">
            <h2 className="display text-2xl font-extrabold tracking-tight">Envoyer un message</h2>
            <p className="mt-2 text-sm text-white/60">
              Remplissez le formulaire, on revient vers vous rapidement.
            </p>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white/70 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Jean Dupont"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#2AA7FF]/50 focus:outline-none focus:ring-2 focus:ring-[#2AA7FF]/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white/70 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="jean@exemple.fr"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#2AA7FF]/50 focus:outline-none focus:ring-2 focus:ring-[#2AA7FF]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-white/70 mb-2">
                  Sujet
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#2AA7FF]/50 focus:outline-none focus:ring-2 focus:ring-[#2AA7FF]/20 transition-all"
                >
                  <option value="" className="bg-[#022b4a]">Choisir un sujet...</option>
                  <option value="partenariat" className="bg-[#022b4a]">Devenir partenaire</option>
                  <option value="inscription" className="bg-[#022b4a]">Inscription au club</option>
                  <option value="portail" className="bg-[#022b4a]">Question sur le portail</option>
                  <option value="autre" className="bg-[#022b4a]">Autre demande</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white/70 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Votre message..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#2AA7FF]/50 focus:outline-none focus:ring-2 focus:ring-[#2AA7FF]/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#005596] to-[#2AA7FF] px-6 py-4 text-base font-extrabold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#2AA7FF]/20"
              >
                Envoyer le message
              </button>

              <p className="text-center text-xs text-white/40">
                En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
              </p>
            </form>
          </SpotlightCard>
        </div>
      </Section>

      {/* Map placeholder */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/3 to-transparent h-80">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">🗺️</div>
              <div className="text-lg font-semibold text-white/60">Carte interactive</div>
              <div className="text-sm text-white/40 mt-1">Stade Municipal — Vallée de la Bruche</div>
            </div>
          </div>
          {/* Fake map grid */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          />
        </div>
      </Section>
    </main>
  );
}
