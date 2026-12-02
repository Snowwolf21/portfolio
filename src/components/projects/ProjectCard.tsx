import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
}

function ProjectLinks({ project }: Props) {
  const linkClass =
    "font-mono text-xs uppercase tracking-[0.06em] text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

  return (
    <div className="flex flex-wrap gap-6">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: live site (opens in new tab)`}
          className={linkClass}
        >
          Live ↗
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: source on GitHub (opens in new tab)`}
          className={linkClass}
        >
          GitHub ↗
        </a>
      )}
    </div>
  );
}

function Meta({ project }: Props) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
      <span>{project.category}</span>
      {project.featured && <span className="text-accent">★ Featured</span>}
      {project.role && (
        <span>
          {project.role}
          {project.team && ` · ${project.team}`}
        </span>
      )}
    </p>
  );
}

function TechLine({ project }: Props) {
  return (
    <p className="font-mono text-xs text-muted-foreground">
      {project.technologies.join(" · ")}
    </p>
  );
}

function Screenshot({ project }: Props) {
  if (!project.image) return null;
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted">
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

/**
 * Full-width project card: screenshot on the left, details on the right
 * (stacked on small screens).
 */
export default function ProjectCard({ project }: Props) {
  const hasImage = Boolean(project.image);

  return (
    <article
      className={cn(
        "group grid items-center gap-6 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-accent/60 sm:p-6 lg:gap-12 lg:p-8",
        hasImage && "lg:grid-cols-[1.15fr_1fr]"
      )}
    >
      <Screenshot project={project} />

      <div className="flex flex-col gap-5">
        <Meta project={project} />
        <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground md:text-3xl">
          {project.title}
        </h3>
        <p className="leading-relaxed text-muted-foreground">{project.description}</p>

        {project.learnings.length > 0 && (
          <ul className="space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
            {project.learnings.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-accent" aria-hidden="true">→</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        <TechLine project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
