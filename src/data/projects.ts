export type Project = {
  slug: string;
  name: string;
  category: "Web" | "Mobile" | "Design" | "AI" | "Cloud";
  summary: string;
  metaDescription: string;
  description: string;
  image: string;
  tags: string[];
  results: string[];
};

export const projects: Project[] = [
  {
    slug: "project-atlas",
    name: "Project Atlas",
    category: "Web",
    summary: "A concept for a fast B2B website designed to generate more enquiries.",
    metaDescription:
      "Explore Project Atlas, a web concept built to turn visitors into B2B enquiries with fast page loads and modular reusable screens.",
    description:
      "A concept project showing how a B2B business can simplify product discovery, shorten enquiry flows and run fast pages across mobile and desktop.",
    image: "/images/editorial/project-atlas.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    results: [
      "Concept focus: clear messaging and direct enquiry path",
      "Concept focus: fast page loads using reusable UI blocks",
    ],
  },
  {
    slug: "project-pulse",
    name: "Project Pulse",
    category: "Mobile",
    summary: "A concept for an everyday mobile app that keeps working offline.",
    metaDescription:
      "Explore Project Pulse, an iOS and Android app concept designed for daily workflows with smooth navigation and reliable offline capture.",
    description:
      "A concept project exploring cross-platform mobile design for daily operations, simple task tracking and dependable offline syncing.",
    image: "/images/editorial/project-pulse.jpg",
    tags: ["Mobile", "UX", "Design System"],
    results: [
      "Concept focus: consistent experience on iOS and Android",
      "Concept focus: reliable offline capture when mobile signal drops",
    ],
  },
  {
    slug: "project-clearview",
    name: "Project Clearview",
    category: "AI",
    summary: "A concept for AI workflow automation with human review built in.",
    metaDescription:
      "Explore Project Clearview, an AI automation concept that sorts incoming customer requests while keeping human review before sending.",
    description:
      "A concept project showing how operations teams can sort incoming enquiries, prepare structured draft replies and review outputs before sending.",
    image: "/images/editorial/studio-lounge.jpg",
    tags: ["AI", "Automation"],
    results: [
      "Concept focus: faster triage of routine incoming requests",
      "Concept focus: clear human approval before messages go out",
    ],
  },
  {
    slug: "project-harbor",
    name: "Project Harbor",
    category: "Cloud",
    summary: "A concept for reliable cloud hosting with automated, zero-downtime releases.",
    metaDescription:
      "Explore Project Harbor, a cloud concept built around automated releases, live monitoring and reliable hosting without downtime.",
    description:
      "A concept project outlining right-sized cloud infrastructure, automated release checks and early monitoring alerts for growing software.",
    image: "/images/editorial/project-harbor.jpg",
    tags: ["Cloud", "DevOps", "CI/CD"],
    results: [
      "Concept focus: repeatable release steps with safety checks",
      "Concept focus: live uptime monitoring and clear alerts",
    ],
  },
];

export const projectCategories = ["All", "Web", "Mobile", "Design", "AI", "Cloud"] as const;
export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
