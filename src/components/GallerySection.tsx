"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";

const gallery = [
  { id: 1, category: "match", alt: "Match en cours" },
  { id: 2, category: "entrainement", alt: "Entraînement jeunes" },
  { id: 3, category: "event", alt: "Remise des récompenses" },
  { id: 4, category: "match", alt: "Célébration but" },
  { id: 5, category: "club", alt: "Photo d'équipe" },
  { id: 6, category: "entrainement", alt: "Séance technique" },
];

const categories = [
  { id: "all", label: "Tout" },
  { id: "match", label: "Matchs" },
  { id: "entrainement", label: "Entraînements" },
  { id: "event", label: "Événements" },
  { id: "club", label: "Vie du club" },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = activeCategory === "all" 
    ? gallery 
    : gallery.filter(img => img.category === activeCategory);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#005596]" />
                VIE DU CLUB
              </div>
              <h2 className="mt-5 display text-3xl font-black tracking-tight sm:text-4xl">
                Les moments qui comptent
              </h2>
              <p className="mt-3 text-white/60 max-w-xl">
                Matchs, entraînements, fêtes, remises de récompenses — le club vit toute l'année.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat.id
                      ? "bg-[#005596] text-white"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((img, i) => (
              <div
                key={img.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent transition-all duration-500 hover:border-white/20 hover:scale-[1.02]"
                onMouseEnter={() => setHoveredId(img.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Placeholder gradient (replace with real images later) */}
                <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-700 ${
                  i % 3 === 0 
                    ? "from-[#005596]/40 via-[#022b4a]/60 to-[#2AA7FF]/20" 
                    : i % 3 === 1
                    ? "from-[#2AA7FF]/30 via-[#005596]/40 to-[#022b4a]/60"
                    : "from-[#022b4a]/60 via-[#2AA7FF]/20 to-[#005596]/40"
                } ${hoveredId === img.id ? "scale-110" : "scale-100"}`} />

                {/* Placeholder icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                    <svg className="h-8 w-8 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                {/* Overlay info */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 via-black/50 to-transparent p-5 transition-transform duration-500 group-hover:translate-y-0">
                  <div className="text-sm font-extrabold text-white">{img.alt}</div>
                  <div className="mt-1 text-xs text-white/60 capitalize">{img.category}</div>
                </div>

                {/* Corner badge */}
                <div className="absolute right-3 top-3 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Voir
                </div>
              </div>
            ))}
          </div>

          {/* Load more / CTA */}
          <div className="mt-10 text-center">
            <button className="group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/10">
              <span>Voir toutes les photos</span>
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
