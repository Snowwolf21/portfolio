export type ProjectKind = "personal" | "collaboration";

export interface Project {
  id: number;
  kind: ProjectKind;
  title: string;
  category: string;
  description: string;
  image?: string;
  github?: string;
  live?: string;
  technologies: string[];
  learnings: string[];
  /** Shown full width at the top of its tab. */
  featured?: boolean;
  /** For collaborations: what you did, e.g. "Frontend contributor". */
  role?: string;
  /** For collaborations: the team, company or repo owner. */
  team?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    kind: "personal",
    title: "Stock Inventory Management",
    category: "Operations",
    featured: true,
    description:
      "An inventory system with role-based workspaces for staff, managers and admins, covering stock control, POS sales and order processing, with analytics for the super-admin.",
    image: "/projects/stock-inventory.png",
    github: "https://github.com/Snowwolf21/stock-management",
    live: "https://stock-management-main.vercel.app",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    learnings: [
      "Role-based authentication using JWT",
      "Real-time data polling with REST APIs",
      "MongoDB aggregation pipelines for metrics",
      "Responsive dashboard layout with CSS Grid",
    ],
  },
  {
    id: 2,
    kind: "personal",
    title: "RSS Feed Reader",
    category: "Productivity",
    description:
      "A full-stack feed reader with read/unread tracking, saved articles, subscription management, authentication and dark mode.",
    image: "/projects/rss-feed.png",
    github: "https://github.com/Snowwolf21/frontpage_feed_reader_main",
    live: "https://snowwolfrssfeed.vercel.app",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Zustand", "Redis"],
    learnings: [
      "JWT authentication",
      "Client-side encryption with crypto-js",
      "Parsing RSS feeds",
    ],
  },
  {
    id: 3,
    kind: "personal",
    title: "Personal Finance Dashboard",
    category: "Finance",
    description:
      "Track income and expenses, analyse spending patterns and manage budgets, with filters kept in the URL so every view is shareable.",
    image: "/projects/personal-finance.png",
    github: "https://github.com/Snowwolf21/personal-finance",
    live: "https://personal-finance-snowwolfdev.vercel.app/",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    learnings: [
      "URL-driven state synchronisation",
      "Responsive CSS Grid tables",
      "State management with Zustand",
    ],
  },

  // ── Collaborations ─────────────────────────────────────────────
  // Add projects you contributed to with kind: "collaboration".
  // Until one exists, the "Collaborations" tab shows an empty state
  // that links to your GitHub profile.
  // {
  //   id: 4,
  //   kind: "collaboration",
  //   title: "Project name",
  //   category: "Open source",
  //   role: "Frontend contributor",
  //   team: "Team or org name",
  //   description: "What the project is and what you changed in it.",
  //   github: "https://github.com/org/repo/pulls?q=author:Snowwolf21",
  //   live: "https://…",
  //   technologies: ["React", "TypeScript"],
  //   learnings: ["What you built or fixed"],
  // },
];
