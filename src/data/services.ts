export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  outcomes: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "High-performance websites and web apps built to scale with your business.",
    description:
      "We engineer fast, secure, and maintainable web products—from marketing sites to complex platforms—using modern architectures that grow with you.",
    outcomes: ["Faster load times and higher conversion", "Clean, scalable codebase", "Reliable releases and measurable quality"],
    deliverables: ["Next.js web applications", "Headless CMS & integrations", "Performance & SEO optimization", "QA and launch support"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    short: "Polished iOS and Android experiences that feel native and dependable.",
    description:
      "We design and build mobile products that users trust—focused on smooth interactions, offline resilience, and a solid foundation for iteration.",
    outcomes: ["Engaging mobile experiences", "Stable, maintainable apps", "Faster path to store launch"],
    deliverables: ["Cross-platform app development", "App Store / Play release support", "Analytics & crash monitoring", "Ongoing iteration"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Clear, human-centered interfaces that turn complexity into confidence.",
    description:
      "We shape products around real user needs—combining research, structure, and refined visuals to create experiences that feel effortless.",
    outcomes: ["Clearer user journeys", "Consistent design language", "Higher engagement and trust"],
    deliverables: ["Product discovery & UX flows", "Wireframes and prototypes", "Design systems", "Accessibility-minded UI"],
  },
  {
    slug: "ai-and-automation",
    title: "AI & Automation",
    short: "Practical AI that streamlines work and unlocks smarter decisions.",
    description:
      "We integrate AI where it delivers real value—automating repetitive workflows, surfacing insights, and building safe, controllable AI features.",
    outcomes: ["Reduced manual effort", "Smarter operations", "Responsible, measurable AI use"],
    deliverables: ["AI feature integration", "Workflow automation", "Custom copilots & assistants", "Evaluation and monitoring"],
  },
  {
    slug: "cloud-and-devops",
    title: "Cloud & DevOps",
    short: "Secure, observable infrastructure that keeps your product flowing.",
    description:
      "We build cloud foundations that are reliable and cost-aware—so your team can ship confidently with strong observability and security baked in.",
    outcomes: ["Improved reliability & uptime", "Faster, safer deployments", "Better visibility into systems"],
    deliverables: ["Cloud architecture", "CI/CD pipelines", "Monitoring & alerting", "Security hardening"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
