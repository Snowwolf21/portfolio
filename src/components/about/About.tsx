import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { about } from "@/data/about";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading index={1} label="About" title={about.statement} />

      <Reveal className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground md:text-lg">
          {about.description.trim()}
        </p>

        <dl className="grid grid-cols-3 gap-px self-start overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-1">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse bg-card p-5">
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground md:text-4xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
