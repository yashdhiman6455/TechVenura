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
<<<<<<< Updated upstream
    title: "A website that turns visitors into enquiries",
    description: "Fast, search-ready, and easy for your team to update.",
    includes: ["Conversion-focused design", "Fast, SEO-ready build", "CMS & analytics setup"],
    ctaLabel: "Start a website project",
=======
    title: "Websites that turn visitors into customers",
    description: "Get more enquiries with clear wording, fast pages and content you can update easily.",
    includes: ["Pages planned around your goals", "Fast, SEO-friendly code", "Content you can update yourself"],
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=website",
  },
  {
    id: "mobile",
    label: "I need a mobile app",
    projectType: "Mobile App",
    eyebrow: "Mobile Apps",
<<<<<<< Updated upstream
    title: "An app people keep coming back to",
    description: "Smooth iOS and Android experiences built to scale.",
    includes: ["Cross-platform app", "Offline-ready & reliable", "Store launch support"],
    ctaLabel: "Start a mobile app project",
=======
    title: "Apps your customers want to open",
    description: "Keep users engaged on iOS and Android with reliable performance and clear screens.",
    includes: ["iOS & Android app", "Works offline cleanly", "App Store launch care"],
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=mobile",
  },
  {
    id: "automation",
    label: "I want to automate work",
    projectType: "AI & Automation",
    eyebrow: "AI & Automation",
<<<<<<< Updated upstream
    title: "Less manual work, more momentum",
    description: "Practical AI and workflows that save hours every week.",
    includes: ["Workflow audit & design", "AI or copilot integration", "Safe, measurable rollout"],
    ctaLabel: "Start an automation project",
=======
    title: "Automated workflows without heavy overhead",
    description: "Save your team hours every week with AI tools built around how your business works.",
    includes: ["Manual task review", "Human-reviewed AI tools", "Safe staged rollout"],
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=automation",
  },
  {
    id: "cloud",
    label: "I need cloud help",
    projectType: "Cloud & DevOps",
    eyebrow: "Cloud & DevOps",
<<<<<<< Updated upstream
    title: "Infrastructure that stays calm under load",
    description: "Secure, observable cloud foundations your team can trust.",
    includes: ["Cloud architecture review", "Automated CI/CD pipelines", "Monitoring & security"],
    ctaLabel: "Start a cloud project",
=======
    title: "Cloud setups that stay steady under load",
    description: "Release updates safely and manage hosting costs with automated checks and monitoring.",
    includes: ["Cloud cost & health check", "Automated release steps", "Live uptime alerts"],
    ctaLabel: "Start a project",
>>>>>>> Stashed changes
    href: "/contact?type=cloud",
  },
];

export const serviceDropTypes: Record<string, ServiceDropOption["projectType"]> = {
  website: "Web Development",
  mobile: "Mobile App",
  automation: "AI & Automation",
  cloud: "Cloud & DevOps",
};
