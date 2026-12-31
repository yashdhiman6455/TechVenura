export type ServiceDropId = "website" | "mobile" | "automation" | "cloud";

export type ServiceDropOption = {
  id: ServiceDropId;
  label: string;
  projectType:
    | "Web Development"
    | "Mobile Apps"
    | "AI & Automation"
    | "Cloud & DevOps";
  eyebrow: string;
  title: string;
  description: string;
  includes: [string, string, string];
  ctaLabel: string;
  href: string;
};

export const serviceDropOptions: ServiceDropOption[] = [
  {
    id: "website",
    label: "I need a website",
    projectType: "Web Development",
    eyebrow: "Web Development",
    title: "Websites that turn visitors into customers",
    description: "Get more enquiries with clear wording, fast pages and content you can update easily.",
    includes: ["Pages planned around your goals", "Fast, SEO-friendly code", "Content you can update yourself"],
<<<<<<< Updated upstream
    ctaLabel: "Start a Project",
=======
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=website",
  },
  {
    id: "mobile",
    label: "I need a mobile app",
    projectType: "Mobile Apps",
    eyebrow: "Mobile Apps",
    title: "Apps your customers want to open",
    description: "Keep users engaged on iOS and Android with reliable performance and clear screens.",
    includes: ["iOS & Android app", "Works offline cleanly", "App Store launch care"],
<<<<<<< Updated upstream
    ctaLabel: "Start a Project",
=======
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=mobile",
  },
  {
    id: "automation",
    label: "I want to automate work",
    projectType: "AI & Automation",
    eyebrow: "AI & Automation",
    title: "Automated workflows without heavy overhead",
    description: "Save your team hours every week with AI tools built around how your business works.",
    includes: ["Manual task review", "Human-reviewed AI tools", "Safe staged rollout"],
<<<<<<< Updated upstream
    ctaLabel: "Start a Project",
=======
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=automation",
  },
  {
    id: "cloud",
    label: "I need cloud help",
    projectType: "Cloud & DevOps",
    eyebrow: "Cloud & DevOps",
    title: "Cloud setups that stay steady under load",
    description: "Release updates safely and manage hosting costs with automated checks and monitoring.",
    includes: ["Cloud cost & health check", "Automated release steps", "Live uptime alerts"],
<<<<<<< Updated upstream
    ctaLabel: "Start a Project",
=======
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=cloud",
  },
];

export const serviceDropTypes: Record<string, ServiceDropOption["projectType"]> = {
  website: "Web Development",
  mobile: "Mobile Apps",
  automation: "AI & Automation",
  cloud: "Cloud & DevOps",
};
