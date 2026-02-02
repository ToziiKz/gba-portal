import Link from "next/link";
import { Container } from "@/components/Container";

const news = [
  {
    id: 1,
    category: "Match",
    date: "2 Fév 2026",
    title: "Victoire éclatante des Seniors A face au FC Exemple",
    excerpt: "Score final 2-1, une performance collective remarquable qui propulse l'équipe en tête du classement.",
    featured: true,
  },
  {
    id: 2,
    category: "Jeunes",
    date: "1 Fév 2026",
    title: "Tournoi U13 : les inscriptions sont ouvertes",
    excerpt: "Le traditionnel tournoi de février accueillera 16 équipes de la région.",
    featured: false,
  },
  {
    id: 3,
    category: "Club",
    date: "30 Jan 2026",
    title: "Nouveau partenaire : Boulangerie Martin rejoint la famille",
    excerpt: "Un partenariat local qui renforce notre ancrage dans la vallée.",
    featured: false,
  },
  {
    id: 4,
    category: "Formation",
    date: "28 Jan 2026",
    title: "Stage gardiens de but pendant les vacances",
    excerpt: "5 jours intensifs pour progresser avec notre coach spécialisé.",
    featured: false,
  },
];

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    Match: "bg-green-500/20 text-green-400 border-green-500/30",
    Jeunes: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    Club: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    Formation: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${colors[category] || "bg-white/10 text-white/70 border-white/20"}`}>
      {category}
    </span>
  );
}

export function NewsSection() {
  const [featured, ...rest] = news;

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                </span>
                ACTUALITÉS
              </div>
              <h2 className="mt-5 display text-3xl font-black tracking-tight sm:text-4xl">
                Les dernières news
              </h2>
            </div>
            <Link 
              href="/espace-supporters" 
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              Toutes les actus
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Featured article */}
            {featured && (
              <Link
                href="#"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent transition-all duration-500 hover:border-white/20 lg:row-span-2"
              >
                {/* Image placeholder */}
                <div className="aspect-[16/9] lg:aspect-auto lg:h-full relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#005596]/40 via-[#022b4a]/60 to-[#2AA7FF]/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
                      <svg className="h-12 w-12 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <CategoryBadge category={featured.category} />
                      <span className="text-xs text-white/50">{featured.date}</span>
                    </div>
                    <h3 className="display text-xl font-extrabold text-white lg:text-2xl group-hover:text-[#2AA7FF] transition-colors">
                      {featured.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/60 line-clamp-2">{featured.excerpt}</p>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#005596]/0 blur-3xl transition-all duration-500 group-hover:bg-[#2AA7FF]/20" />
              </Link>
            )}

            {/* Other articles */}
            <div className="grid gap-4">
              {rest.map((article) => (
                <Link
                  key={article.id}
                  href="#"
                  className="group flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/8"
                >
                  {/* Thumbnail placeholder */}
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#005596]/30 to-[#2AA7FF]/10">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="h-6 w-6 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <CategoryBadge category={article.category} />
                      <span className="text-xs text-white/40">{article.date}</span>
                    </div>
                    <h3 className="font-extrabold text-white text-sm line-clamp-2 group-hover:text-[#2AA7FF] transition-colors">
                      {article.title}
                    </h3>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-white/30 transition-all group-hover:text-white/60 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
