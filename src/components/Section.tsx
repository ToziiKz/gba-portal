import type { HTMLAttributes, PropsWithChildren } from "react";
import { Container } from "@/components/Container";

type SectionProps = PropsWithChildren<HTMLAttributes<HTMLElement>>;

export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section
      {...props}
      className={["py-14 sm:py-20", className].filter(Boolean).join(" ")}
    >
      <Container>{children}</Container>
    </section>
  );
}
