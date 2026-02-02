"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/Container";

const stats = [
  { value: 250, suffix: "+", label: "Licenciés", desc: "Joueurs actifs au club" },
  { value: 12, suffix: "", label: "Équipes", desc: "Des U7 aux Seniors" },
  { value: 45, suffix: " ans", label: "D'histoire", desc: "Depuis 1979" },
  { value: 98, suffix: "%", label: "Satisfaction", desc: "Retour des familles" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight">
      {count}
      <span className="text-[#2AA7FF]">{suffix}</span>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#005596]/10 to-transparent" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <Container>
        <div className="relative">
          {/* Header */}
          <div className="mb-16 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70">
              <span className="h-2 w-2 rounded-full bg-[#005596]" />
              LE CLUB EN CHIFFRES
            </div>
            <h2 className="mt-5 display text-3xl font-black tracking-tight sm:text-4xl">
              Un club qui grandit.
              <span className="block text-white/60">Une communauté qui rassemble.</span>
            </h2>
          </div>

          {/* Stats grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-500 hover:border-white/20 hover:bg-white/8"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Glow effect */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#005596]/30 blur-2xl transition-all duration-500 group-hover:bg-[#2AA7FF]/30" />
                
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                
                <div className="mt-4">
                  <div className="text-lg font-extrabold text-white">{stat.label}</div>
                  <div className="mt-1 text-sm text-white/50">{stat.desc}</div>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#005596] via-[#2AA7FF] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          {/* Bottom decoration */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
            <div className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs font-semibold text-white/60">
              Saison 2024-2025
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>
        </div>
      </Container>
    </section>
  );
}
