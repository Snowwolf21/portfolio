"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { projects, type ProjectKind } from "@/data/projects";
import { socials } from "@/data/socials";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

const TABS: { kind: ProjectKind; label: string }[] = [
  { kind: "personal", label: "Personal" },
  { kind: "collaboration", label: "Collaborations" },
];

const github = socials.find((s) => s.name === "GitHub")?.href;

export default function ProjectGrid() {
  const [active, setActive] = useState<ProjectKind>("personal");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const list = projects.filter((p) => p.kind === active);
  // Featured projects first, then the rest in data order.
  const ordered = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  // WAI-ARIA tabs: arrow keys move between tabs, Home/End jump to the ends.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(TABS[next].kind);
    tabRefs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label="Project type"
        className="mb-8 inline-flex rounded-full border border-border bg-card p-1"
      >
        {TABS.map((tab, i) => {
          const selected = tab.kind === active;
          const count = projects.filter((p) => p.kind === tab.kind).length;
          return (
            <button
              key={tab.kind}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${tab.kind}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.kind}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.kind)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {selected && (
                <motion.span
                  layoutId="project-tab-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                />
              )}
              <span className="relative">
                {tab.label} <span className="opacity-70">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="space-y-6 outline-none md:space-y-8"
        >
          {list.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center">
              <p className="font-display text-2xl font-bold text-foreground">
                Team work, coming soon.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Projects I&apos;ve contributed to with other developers will be
                listed here.
              </p>
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block font-mono text-xs uppercase tracking-[0.06em] text-accent hover:underline"
                >
                  See my GitHub activity ↗
                </a>
              )}
            </div>
          ) : (
            ordered.map((p) => <ProjectCard key={p.id} project={p} />)
          )}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
