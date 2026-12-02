import { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

/** Standard page section: hairline divider on top, consistent vertical rhythm. */
export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-b border-border py-20 md:py-28 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
