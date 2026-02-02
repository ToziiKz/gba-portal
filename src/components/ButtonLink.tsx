import Link from "next/link";
import type { ComponentPropsWithoutRef, PropsWithChildren } from "react";
import { ui } from "@/components/ui";

type Props = PropsWithChildren<
  ComponentPropsWithoutRef<typeof Link> & {
    variant?: "primary" | "secondary" | "ghost";
  }
>;

export function ButtonLink({ variant = "primary", className = "", children, ...props }: Props) {
  const styles =
    variant === "primary"
      ? ui.button.primary
      : variant === "secondary"
      ? ui.button.secondary
      : ui.button.ghost;

  return (
    <Link {...props} className={`${ui.focus.ring} ${styles} ${className}`.trim()}>
      {/* Shimmer effect for primary */}
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      {/* Border glow for secondary */}
      {variant === "secondary" && (
        <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-[#2AA7FF]/0 via-[#2AA7FF]/10 to-[#2AA7FF]/0" />
      )}
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
