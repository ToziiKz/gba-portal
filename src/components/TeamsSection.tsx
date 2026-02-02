"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import Link from "next/link";

const teams = [
  {
    name: "Seniors A",
    category: "Seniors",
    players: 22,
    coach: "Thomas M.",
    nextMatch: "Dim 15:00",
    position: "2ème",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Seniors B",
    category: "Seniors",
    players: 20,
    coach: "Marc D.",
    nextMatch: "Dim 15:00",
    position: "5ème",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "U17",
    category: "Jeunes",
    players: 18,
    coach: "Pierre L.",
    nextMatch: "Sam 14:00",
    position: "3ème",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "U15",
    category: "Jeunes",
    players: 16,
    coach: "Julien R.",
    nextMatch: "Sam 13:00",
    position: "1er",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "U13",
    category: "Jeunes",
    players: 18,
    coach: "Sophie B.",
    nextMatch: "Sam 11:00",
    position: "4ème",
    color: "from-red-500 to-rose-500",
  },
  {
    name: "U11",
    category: "École de foot",
    players: 24,
    coach: "Marie C.",
    nextMatch: "Sam 10:00",
    position: "-",
    color: "from-indigo-500 to-violet-500",
  },
];

const categories = ["Tous", "Seniors", "Jeunes", "École de foot"];

export function TeamsSection() {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = activeCategory === "Tous" 
    ? teams 
    : teams.filter(t => t.category === activeCategory);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#005596]" />
                NOS ÉQUIPES
              </div>
              <h2 className="mt-5 display text-3xl font-black tracking-tight sm:text-4xl">
                12 équipes, une famille
              </h2>
              <p className="mt-3 text-white/60 max-w-xl">
                Des U7 aux Seniors, chaque génération porte les couleurs du club.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#005596] text-white"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Teams grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((team, i) => (
              <Link
                key={team.name}
                href="/espace-supporters"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:border-white/20 hover:bg-white/8 hover:scale-[1.02]"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Gradient accent */}
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${team.color} opacity-20 blur-2xl transition-all duration-500 group-hover:opacity-40 group-hover:scale-150`} />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className={`inline-flex rounded-lg bg-gradient-to-r ${team.color} px-3 py-1 text-xs font-bold text-white`}>
                        {team.category}
                      </div>
                      <h3 className="mt-3 display text-2xl font-black text-white">{team.name}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white/80">{team.position}</div>
                      <div className="text-xs text-white/40">Classement</div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-white/40">Effectif</div>
                      <div className="text-lg font-bold text-white">{team.players} joueurs</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40">Coach</div>
                      <div className="text-lg font-bold text-white">{team.coach}</div>
                    </div>
                  </div>

                  {/* Next match */}
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <div>
                      <div className="text-xs text-white/40">Prochain match</div>
                      <div className="font-semibold text-white">{team.nextMatch}</div>
                    </div>
                    <div className="rounded-full bg-white/10 p-2 transition-all group-hover:bg-white/20">
                      <svg className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View all CTA */}
          <div className="mt-10 text-center">
            <Link
              href="/espace-supporters"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white/25 hover:bg-white/10"
            >
              Voir toutes les équipes
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
