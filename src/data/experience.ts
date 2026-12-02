export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  current?: boolean;
}

// From CV. Engineering roles are kept because they show the systems thinking
// behind the frontend work, written as outcomes rather than duties.
export const experience: ExperienceItem[] = [
  {
    period: "2026 — Present",
    company: "Independent",
    role: "Full-Stack Engineer",
    location: "Remote",
    summary:
      "Left production management to focus full-time on software. I design, build and ship full-stack web apps end to end, frontend-first with React, Next.js and TypeScript, backed by Node.js, Express and MongoDB, deployed continuously on Vercel.",
    current: true,
  },
  {
    period: "2022 — 2026",
    company: "Owu Crown Food and Beverages Ltd",
    role: "Production Manager",
    location: "Ibadan",
    summary:
      "Led a 20+ person production team and kept compressors, PET blowing and filling lines running through root-cause troubleshooting, the same discipline I now apply to debugging software.",
  },
  {
    period: "2021 — 2022",
    company: "Delony Group Ltd",
    role: "Inventory Clerk (NYSC)",
    location: "Owerri",
    summary:
      "Ran physical stock counts, reconciled discrepancies against records and reorganised warehouse storage. This is the problem my Stock Inventory app now solves in software.",
  },
  {
    period: "2018",
    company: "Owu Crown Hotel",
    role: "Maintenance Engineer Intern",
    location: "Ibadan",
    summary:
      "Carried out preventive maintenance on drives, motors and belts, and kept accurate records of every job and the materials used.",
  },
];

export const education = {
  school: "Osun State University",
  degree: "B.Eng, Mechanical Engineering",
  period: "2015 — 2021",
};
