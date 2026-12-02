import type { IconType } from "react-icons";
import { FaHtml5, FaNodeJs, FaReact } from "react-icons/fa6";
import {
  SiExpress,
  SiFramer,
  SiGit,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { GiBearFace } from "react-icons/gi";
import { TbApi } from "react-icons/tb";

/**
 * Icon + brand colour for every skill shown on the site.
 * Monochrome brands use `text-foreground` so they work in both themes.
 */
export const techIcons = {
  TypeScript: { icon: SiTypescript, color: "text-[#3178C6]" },
  JavaScript: { icon: SiJavascript, color: "text-[#F7DF1E]" },
  "HTML & CSS": { icon: FaHtml5, color: "text-[#E44D26]" },
  React: { icon: FaReact, color: "text-[#61DAFB]" },
  "Next.js": { icon: SiNextdotjs, color: "text-foreground" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "text-[#06B6D4]" },
  Zustand: { icon: GiBearFace, color: "text-[#B7791F]" },
  "Framer Motion": { icon: SiFramer, color: "text-foreground" },
  Express: { icon: SiExpress, color: "text-foreground" },
  "Node.js": { icon: FaNodeJs, color: "text-[#5FA04E]" },
  MongoDB: { icon: SiMongodb, color: "text-[#47A248]" },
  Redis: { icon: SiRedis, color: "text-[#DC382D]" },
  "REST APIs": { icon: TbApi, color: "text-accent" },
  "JWT auth": { icon: SiJsonwebtokens, color: "text-[#D63AFF]" },
  Git: { icon: SiGit, color: "text-[#F05032]" },
  Vercel: { icon: SiVercel, color: "text-foreground" },
} satisfies Record<string, { icon: IconType; color: string }>;

export type TechName = keyof typeof techIcons;
