import type { PropsWithChildren } from "react";
import { ui } from "@/components/ui";

type Props = PropsWithChildren<{
  title?: string;
  eyebrow?: string;
  className?: string;
}>;

export function SpotlightCard({ title, eyebrow, className = "", children }: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur ${ui.transition.smooth} ${ui.hover.lift} ${ui.hover.glow} hover:border-white/20 ${className}`.trim()}
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl transition group-hover:bg-brand-400/25" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-white/10 blur-3xl opacity-70" />
      {/* Shine */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute -left-20 top-0 h-full w-40 -skew-x-12 bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      {(eyebrow || title) && (
        <div className="relative mb-4">
          {eyebrow ? <div className="text-xs font-semibold text-white/60">{eyebrow}</div> : null}
          {title ? <div className="mt-1 text-base font-extrabold text-white">{title}</div> : null}
        </div>
      )}

      <div className="relative">{children}</div>
    </div>
  );
}
