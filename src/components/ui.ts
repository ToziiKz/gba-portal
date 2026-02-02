export const ui = {
  // Durations
  dur: {
    fast: "duration-150",
    base: "duration-200",
    slow: "duration-300",
  },

  // Easing
  ease: {
    out: "ease-out",
    smooth: "ease-[cubic-bezier(.2,.8,.2,1)]",
  },

  // Transitions
  transition: {
    base: "transition-all duration-200 ease-out",
    smooth: "transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)]",
  },

  // Focus
  focus: {
    ring: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2AA7FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#022B4A]",
  },

  // Hover interactions
  hover: {
    lift: "hover:-translate-y-0.5",
    glow: "hover:shadow-[0_0_0_1px_rgba(255,255,255,.12),0_10px_30px_rgba(42,167,255,.10)]",
    scale: "hover:scale-[1.02]",
  },

  // Cards
  card: {
    base: "rounded-2xl border border-white/10 bg-white/5",
    interactive:
      "rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7 hover:shadow-[0_0_0_1px_rgba(255,255,255,.10),0_20px_50px_rgba(0,0,0,.25)]",
    glow:
      "rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-all duration-500 hover:border-[#2AA7FF]/30 hover:shadow-[0_0_40px_rgba(42,167,255,.15)]",
  },

  // Buttons / links
  button: {
    primary:
      "group relative overflow-hidden rounded-full bg-brand-500 px-6 py-3 text-sm font-extrabold text-white transition-all duration-300 hover:bg-[#0B6FB8] hover:scale-[1.02] hover:shadow-lg hover:shadow-[#005596]/30 active:scale-[0.98]",
    secondary:
      "group relative overflow-hidden rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]",
    ghost:
      "rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-white/15 active:scale-[0.98]",
  },

  link: {
    text:
      "text-sm font-semibold text-white/70 hover:text-white transition-all duration-200 ease-out",
    underline:
      "text-sm font-semibold text-white/70 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/50 transition-all duration-200 ease-out",
  },

  // Badges
  badge: {
    default: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70",
    live: "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80",
    success: "inline-flex items-center rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400 border border-green-500/30",
    warning: "inline-flex items-center rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-semibold text-yellow-400 border border-yellow-500/30",
    error: "inline-flex items-center rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-400 border border-red-500/30",
  },

  // Inputs
  input: {
    base: "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 transition-all focus:border-[#2AA7FF]/50 focus:outline-none focus:ring-2 focus:ring-[#2AA7FF]/20",
  },

  // Glass effect
  glass: {
    light: "bg-white/5 backdrop-blur-md border border-white/10",
    medium: "bg-white/10 backdrop-blur-lg border border-white/15",
    heavy: "bg-white/15 backdrop-blur-xl border border-white/20",
  },
} as const;
