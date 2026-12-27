export type Project = {
  slug: string;
  name: string;
  category: "Web" | "Mobile" | "Design" | "AI" | "Cloud";
  summary: string;
  description: string;
  image: string; // placeholder path
  tags: string[];
  results: string[]; // use placeholders, no invented metrics
};

export const projects: Project[] = [
  {
    slug: "project-atlas",
    name: "Project Atlas",
    category: "Web",
    summary: "A modern B2B platform experience focused on clarity and speed. [Placeholder case study]",
    description:
      "[Placeholder] A web platform redesign and rebuild focused on performance, usability, and a scalable component system. Replace with a real case study.",
    image: "/placeholders/project-1.svg",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    results: ["[Placeholder result/outcome]", "[Placeholder result/outcome]"],
  },
  {
    slug: "project-pulse",
    name: "Project Pulse",
    category: "Mobile",
    summary: "A mobile product concept with a calm, reliable user flow. [Placeholder case study]",
    description:
      "[Placeholder] A cross-platform mobile app crafted for smooth everyday workflows. Replace with a real case study.",
    image: "/placeholders/project-2.svg",
    tags: ["Mobile", "UX", "Design System"],
    results: ["[Placeholder result/outcome]", "[Placeholder result/outcome]"],
  },
  {
    slug: "project-clearview",
    name: "Project Clearview",
    category: "AI",
    summary: "An AI-assisted workflow that reduces manual effort. [Placeholder case study]",
    description:
      "[Placeholder] A practical automation layer that supports teams with safe, transparent AI features. Replace with a real case study.",
    image: "/placeholders/project-3.svg",
    tags: ["AI", "Automation"],
    results: ["[Placeholder result/outcome]", "[Placeholder result/outcome]"],
  },
  {
    slug: "project-harbor",
    name: "Project Harbor",
    category: "Cloud",
    summary: "A resilient cloud foundation built for confident delivery. [Placeholder case study]",
    description:
      "[Placeholder] Cloud and delivery pipeline improvements focused on reliability and observability. Replace with a real case study.",
    image: "/placeholders/project-4.svg",
    tags: ["Cloud", "DevOps", "CI/CD"],
    results: ["[Placeholder result/outcome]", "[Placeholder result/outcome]"],
  },
];

export const projectCategories = ["All", "Web", "Mobile", "Design", "AI", "Cloud"] as const;
export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
