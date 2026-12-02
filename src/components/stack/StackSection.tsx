import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { stack } from "@/data/stack";
import { techIcons } from "@/lib/tech-icon";

export default function StackSection() {
  return (
    <Section id="stack">
      <SectionHeading
        index={4}
        label="Skills"
        title="Tools of the trade."
        subtitle="What I ship production work with."
      />

      <Reveal className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
        {stack.map((group) => (
          <div key={group.title} className="bg-card p-6 md:p-8">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-accent">
              {group.title}
            </h3>
            <ul className="space-y-3">
              {group.items.map((item) => {
                const { icon: Icon, color } = techIcons[item];
                return (
                  <li key={item} className="flex items-center gap-3 text-base text-foreground">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
                      <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
