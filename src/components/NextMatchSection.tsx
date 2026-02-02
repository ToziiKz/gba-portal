"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";

// Next match data (will be dynamic from Supabase later)
const nextMatch = {
  team: "Seniors A",
  opponent: "FC Exemple",
  date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
  location: "Domicile",
  competition: "Championnat District",
};

function Countdown({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - Date.now();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { value: timeLeft.days, label: "Jours" },
    { value: timeLeft.hours, label: "Heures" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className="flex gap-3">
      {units.map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
            <span className="display text-2xl sm:text-3xl font-black text-white">
              {String(unit.value).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-2 text-xs text-white/50">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}

export function NextMatchSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#005596]/20 via-transparent to-[#005596]/20" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005596]/20 blur-3xl" />
      </div>

      <Container>
        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 sm:p-12 backdrop-blur">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              {/* Left - Match info */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2AA7FF]/30 bg-[#2AA7FF]/10 px-4 py-1.5 text-xs font-semibold text-[#2AA7FF]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AA7FF] opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2AA7FF]"></span>
                  </span>
                  PROCHAIN MATCH
                </div>

                <h2 className="mt-6 display text-3xl font-black tracking-tight sm:text-4xl">
                  {nextMatch.team}
                  <span className="block text-white/60">vs {nextMatch.opponent}</span>
                </h2>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="text-xl">📅</span>
                    <span>
                      {nextMatch.date.toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })} à {nextMatch.date.toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="text-xl">🏟️</span>
                    <span>{nextMatch.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <span className="text-xl">🏆</span>
                    <span>{nextMatch.competition}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/espace-supporters"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#005596] transition-all hover:scale-[1.02] hover:shadow-lg"
                  >
                    Voir les détails
                  </Link>
                  <Link
                    href="/espace-supporters#calendrier"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    Calendrier complet
                  </Link>
                </div>
              </div>

              {/* Right - Countdown */}
              <div className="text-center lg:text-right">
                <div className="text-sm font-semibold text-white/50 mb-4">COUP D'ENVOI DANS</div>
                <div className="flex justify-center lg:justify-end">
                  <Countdown targetDate={nextMatch.date} />
                </div>
                
                {/* Quick actions */}
                <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-end">
                  <button className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 transition-all hover:bg-white/10">
                    📍 Itinéraire
                  </button>
                  <button className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 transition-all hover:bg-white/10">
                    📅 Ajouter au calendrier
                  </button>
                  <button className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white/70 transition-all hover:bg-white/10">
                    🔔 Rappel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
