"use client";

import { Container } from "@/components/Container";

// Placeholder partners (will be replaced with real logos)
const partners = [
  { name: "Partenaire Or 1", tier: "or" },
  { name: "Partenaire Or 2", tier: "or" },
  { name: "Partenaire Argent 1", tier: "argent" },
  { name: "Partenaire Argent 2", tier: "argent" },
  { name: "Partenaire Argent 3", tier: "argent" },
  { name: "Partenaire Bronze 1", tier: "bronze" },
  { name: "Partenaire Bronze 2", tier: "bronze" },
  { name: "Partenaire Bronze 3", tier: "bronze" },
  { name: "Partenaire Bronze 4", tier: "bronze" },
];

export function PartnersSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#005596]/5 to-transparent" />
      </div>

      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#005596]" />
              ILS NOUS SOUTIENNENT
            </div>
            <h2 className="mt-5 display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Nos partenaires
            </h2>
            <p className="mt-3 text-white/50 max-w-lg mx-auto text-sm">
              Des entreprises locales qui croient en notre projet et nous accompagnent au quotidien.
            </p>
          </div>

          {/* Partners grid - tiered display */}
          <div className="space-y-6">
            {/* Gold tier */}
            <div className="flex flex-wrap justify-center gap-4">
              {partners.filter(p => p.tier === "or").map((partner, i) => (
                <div
                  key={i}
                  className="group relative h-24 w-44 overflow-hidden rounded-2xl border-2 border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 to-transparent p-4 transition-all duration-300 hover:border-yellow-500/50 hover:bg-yellow-500/15"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-semibold text-white/50 group-hover:text-white/70 transition-colors">
                      {partner.name}
                    </span>
                  </div>
                  <div className="absolute right-2 top-2 rounded-full bg-yellow-500/20 px-2 py-0.5 text-[10px] font-bold text-yellow-400">
                    OR
                  </div>
                </div>
              ))}
            </div>

            {/* Silver tier */}
            <div className="flex flex-wrap justify-center gap-3">
              {partners.filter(p => p.tier === "argent").map((partner, i) => (
                <div
                  key={i}
                  className="group relative h-20 w-36 overflow-hidden rounded-xl border border-gray-400/20 bg-gradient-to-br from-gray-400/10 to-transparent p-3 transition-all duration-300 hover:border-gray-400/40 hover:bg-gray-400/15"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-semibold text-white/40 group-hover:text-white/60 transition-colors text-center px-2">
                      {partner.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bronze tier */}
            <div className="flex flex-wrap justify-center gap-2">
              {partners.filter(p => p.tier === "bronze").map((partner, i) => (
                <div
                  key={i}
                  className="group relative h-16 w-28 overflow-hidden rounded-lg border border-orange-700/20 bg-gradient-to-br from-orange-700/10 to-transparent p-2 transition-all duration-300 hover:border-orange-700/40 hover:bg-orange-700/15"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-semibold text-white/30 group-hover:text-white/50 transition-colors text-center">
                      {partner.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <a
              href="/espace-partenaires"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/25 hover:bg-white/10"
            >
              Devenir partenaire
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
