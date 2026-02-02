import Link from "next/link";
import { Container } from "@/components/Container";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#005596]/30 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#005596]/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 translate-y-1/3 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
      </div>

      <Container>
        <div className="relative">
          {/* Main CTA card */}
          <div className="relative overflow-hidden rounded-[40px] border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10 sm:p-16 backdrop-blur">
            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2AA7FF]/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-[#005596]/30 blur-2xl" />
            
            {/* Grid pattern overlay */}
            <div 
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, white 1px, transparent 1px),
                  linear-gradient(to bottom, white 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }}
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              {/* Left content */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AA7FF] opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-[#2AA7FF]"></span>
                  </span>
                  Rejoins l'aventure
                </div>

                <h2 className="mt-6 display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                  Prêt à transformer
                  <span className="block bg-gradient-to-r from-white via-[#2AA7FF] to-white bg-clip-text text-transparent">
                    ton club ?
                  </span>
                </h2>

                <p className="mt-6 max-w-xl text-lg text-white/70 leading-relaxed">
                  Convocations, présences, documents, communication — tout au même endroit.
                  Une plateforme pensée pour le football amateur qui veut se professionnaliser.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/login"
                    className="group relative overflow-hidden rounded-2xl bg-white px-8 py-4 text-center text-base font-extrabold text-[#005596] transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-white/20"
                  >
                    <span className="relative z-10">Accéder au portail</span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#005596]/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-center text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:border-white/30 hover:bg-white/10"
                  >
                    Nous contacter
                  </Link>
                </div>
              </div>

              {/* Right side - Feature list */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="text-sm font-semibold text-white/50 mb-4">CE QUI T'ATTEND</div>
                <div className="space-y-4">
                  {[
                    { icon: "⚡", text: "Mise en place en 24h" },
                    { icon: "📱", text: "Interface mobile-first" },
                    { icon: "🔒", text: "Données sécurisées" },
                    { icon: "🎯", text: "Support dédié" },
                    { icon: "♾️", text: "Évolutions continues" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                      <span className="text-xl">{item.icon}</span>
                      <span className="font-semibold text-white/80">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-center">
            <div className="flex items-center gap-2 text-sm text-white/50">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>100% sécurisé</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Réponse sous 24h</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>Made with ❤️ en Alsace</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
