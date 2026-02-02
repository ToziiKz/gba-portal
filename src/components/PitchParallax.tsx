"use client";

import { useEffect, useRef } from "react";

export function PitchParallax({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const xOffset = (y * 0.08) % 56;
      const yOffset = (y * 0.05) % 56;
      el.style.backgroundPosition = `${xOffset}px ${yOffset}px, ${xOffset * 0.6}px ${yOffset * 0.6}px`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} className={className} />;
}
