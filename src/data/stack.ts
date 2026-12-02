import type { TechName } from "@/lib/tech-icon";

export interface StackGroup {
  title: string;
  items: TechName[];
}

export const stack: StackGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "HTML & CSS"],
  },
  {
    title: "Frameworks",
    items: ["React", "Next.js", "Tailwind CSS", "Zustand", "Framer Motion", "Express"],
  },
  {
    title: "Backend & tools",
    items: ["Node.js", "MongoDB", "Redis", "REST APIs", "JWT auth", "Git", "Vercel"],
  },
];
