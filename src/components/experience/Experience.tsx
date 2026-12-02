import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { experience, education } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        index={3}
        label="Experience"
        title="Where I've worked."
        subtitle="Before frontend, I kept machines and production lines running. It's the same job: keep complex systems reliable."
      />

      <Reveal>
        <ol className="border-t border-border">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="grid gap-2 border-b border-border py-8 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <div className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                <p>{job.period}</p>
                <p className="mt-1">{job.location}</p>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-foreground md:text-2xl">
                    {job.role}
                  </h3>
                  {job.current && (
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-foreground">{job.company}</p>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {job.summary}
                </p>
              </div>
            </li>
          ))}

          <li className="grid gap-2 border-b border-border py-8 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
              {education.period}
            </p>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-foreground md:text-2xl">
                {education.degree}
              </h3>
              <p className="text-sm font-medium text-foreground">{education.school}</p>
            </div>
          </li>
        </ol>
      </Reveal>
    </Section>
  );
}
