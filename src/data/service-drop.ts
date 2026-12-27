export type ServiceDropId = "website" | "mobile" | "automation" | "cloud";

export type ServiceDropOption = {
  id: ServiceDropId;
  label: string;
  projectType:
    | "Web Development"
    | "Mobile App"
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
    title: "A website that turns visitors into enquiries",
    description: "Fast, search-ready, and easy for your team to update.",
    includes: ["Conversion-focused design", "Fast, SEO-ready build", "CMS & analytics setup"],
    ctaLabel: "Start a website project",
    href: "/contact?type=website",
  },
  {
    id: "mobile",
    label: "I need a mobile app",
    projectType: "Mobile App",
    eyebrow: "Mobile Apps",
    title: "An app people keep coming back to",
    description: "Smooth iOS and Android experiences built to scale.",
    includes: ["Cross-platform app", "Offline-ready & reliable", "Store launch support"],
    ctaLabel: "Start a mobile app project",
    href: "/contact?type=mobile",
  },
  {
    id: "automation",
    label: "I want to automate work",
    projectType: "AI & Automation",
    eyebrow: "AI & Automation",
    title: "Less manual work, more momentum",
    description: "Practical AI and workflows that save hours every week.",
    includes: ["Workflow audit & design", "AI or copilot integration", "Safe, measurable rollout"],
    ctaLabel: "Start an automation project",
    href: "/contact?type=automation",
  },
  {
    id: "cloud",
    label: "I need cloud help",
    projectType: "Cloud & DevOps",
    eyebrow: "Cloud & DevOps",
    title: "Infrastructure that stays calm under load",
    description: "Secure, observable cloud foundations your team can trust.",
    includes: ["Cloud architecture review", "Automated CI/CD pipelines", "Monitoring & security"],
    ctaLabel: "Start a cloud project",
    href: "/contact?type=cloud",
  },
];

export const serviceDropTypes: Record<string, ServiceDropOption["projectType"]> = {
  website: "Web Development",
  mobile: "Mobile App",
  automation: "AI & Automation",
  cloud: "Cloud & DevOps",
};
