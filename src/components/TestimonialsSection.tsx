"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";

const testimonials = [
  {
    quote: "Depuis qu'on utilise le portail, plus personne n'oublie les convocations. Les réponses tombent en 5 minutes.",
    author: "Thomas M.",
    role: "Coach Seniors A",
    avatar: "TM",
  },
  {
    quote: "Enfin un outil moderne pour un club amateur. On a l'impression d'être un club pro.",
    author: "Sophie L.",
    role: "Présidente",
    avatar: "SL",
  },
  {
    quote: "Je confirme ma présence en 2 secondes depuis mon téléphone. Simple, efficace.",
    author: "Julien R.",
    role: "Joueur U17",
    avatar: "JR",
  },
  {
    quote: "Les parents adorent. Ils ont toutes les infos au même endroit, plus besoin de chercher.",
    author: "Marie D.",
    role: "Parent & Bénévole",
    avatar: "MD",
  },
  {
    quote: "On a divisé par 3 le temps passé sur l'administratif. Maintenant on se concentre sur le terrain.",
    author: "Philippe B.",
    role: "Dirigeant",
    avatar: "PB",
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005596]/20 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-[#2AA7FF]/10 blur-3xl" />
      </div>

      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#2AA7FF] animate-pulse" />
              TÉMOIGNAGES
            </div>
            <h2 className="mt-5 display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Ce qu'ils en disent
            </h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Joueurs, coachs, parents, dirigeants — le club entier profite d'une organisation plus fluide.
            </p>
          </div>

          {/* Main testimonial */}
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-br from-[#005596]/30 via-white/5 to-transparent blur-xl" />
            
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur p-8 sm:p-12">
              {/* Quote icon */}
              <div className="absolute -right-4 -top-4 text-[120px] font-black text-white/5 leading-none select-none">
                "
              </div>

              <div className="relative">
                {testimonials.map((t, i) => (
                  <div
                    key={t.author}
                    className={`transition-all duration-700 ${
                      i === active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                    }`}
                  >
                    <blockquote className="display text-xl sm:text-2xl lg:text-3xl font-bold leading-tight tracking-tight">
                      "{t.quote}"
                    </blockquote>
                    
                    <div className="mt-8 flex items-center gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#005596] to-[#2AA7FF] text-lg font-black text-white">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-extrabold text-white">{t.author}</div>
                        <div className="text-sm text-white/60">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress dots */}
              <div className="mt-8 flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active
                        ? "w-8 bg-[#2AA7FF]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Témoignage ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mini cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {testimonials.map((t, i) => (
              <button
                key={t.author}
                onClick={() => setActive(i)}
                className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                  i === active
                    ? "border-[#2AA7FF]/50 bg-[#2AA7FF]/10"
                    : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl text-sm font-bold transition-colors ${
                    i === active
                      ? "bg-[#2AA7FF] text-white"
                      : "bg-white/10 text-white/70 group-hover:bg-white/15"
                  }`}>
                    {t.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{t.author}</div>
                    <div className="truncate text-xs text-white/50">{t.role}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
