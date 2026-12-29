export type Service = {
  slug: string;
  title: string;
  pageHeadline: string;
  seoTitle: string;
  seoDescription: string;
  short: string;
  description: string;
  outcomes: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    pageHeadline: "Web development services",
    seoTitle: "Web Development Services | TechVenura",
    seoDescription:
      "Custom web development services for fast, search-friendly websites and web apps built to convert visitors into customer enquiries.",
    short: "Fast, SEO-friendly websites and web apps that help you win customers and grow.",
    description:
      "We build fast, easy-to-manage websites and web apps that help turn visitors into customers.",
    outcomes: [
      "Higher conversions from clearer user journeys",
      "A clean codebase your team can grow with ease",
      "Reliable launches backed by real speed checks",
    ],
    deliverables: [
      "Custom websites and web apps",
      "Easy CMS and tool integrations",
      "Speed and SEO optimisation",
      "Testing and launch support",
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    pageHeadline: "Mobile app development for iOS and Android",
    seoTitle: "iOS & Android App Development | TechVenura",
    seoDescription:
      "Custom iOS and Android mobile app development with smooth performance, offline support, regular updates and store submission guidance.",
    short: "Reliable iOS and Android apps that your customers will enjoy using every day.",
    description:
      "Launch a dependable app with smooth performance, offline support and regular updates.",
    outcomes: [
      "Stronger engagement through responsive everyday use",
      "Shared iOS and Android codebase to reduce duplicate work",
      "Guided submission to the App Store and Google Play",
    ],
    deliverables: [
      "iOS and Android app build",
      "Store submission guidance",
      "Offline sync and push alerts",
      "Crash monitoring and updates",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    pageHeadline: "UI/UX design services",
    seoTitle: "UI/UX Design Services | TechVenura",
    seoDescription:
      "Practical UI/UX design services that simplify complex software through user journeys, clickable prototypes and accessible screens.",
    short: "Clear, simple interfaces that show your users exactly what to do next.",
    description:
      "Turn complex products into intuitive screens with clear user flows, clickable prototypes and consistent visual systems.",
    outcomes: [
      "Faster onboarding with fewer customer support requests",
      "Consistent visual structure across every screen",
      "Higher user trust through accessible contrast and states",
    ],
    deliverables: [
      "User journeys and wireframes",
      "Clickable product prototypes",
      "Reusable UI component library",
      "Accessibility and state checks",
    ],
  },
  {
    slug: "ai-and-automation",
    title: "AI & Automation",
    pageHeadline: "AI and workflow automation services",
    seoTitle: "AI & Workflow Automation Services | TechVenura",
    seoDescription:
      "Custom AI and workflow automation services that cut repetitive manual tasks, connect tools and keep people in control of output.",
    short: "Practical AI workflows that save your team hours of manual work each week.",
    description:
      "Save team hours with targeted AI tools and workflow automation built with human review and clear quality checks.",
    outcomes: [
      "Less repetitive data entry across daily operations",
      "Faster answers pulled from your existing company knowledge",
      "Safe AI features where your team keeps final review",
    ],
    deliverables: [
      "Workflow and bottleneck review",
      "Custom AI assistants and routing",
      "Tool and API automation",
      "Quality checks and monitoring",
    ],
  },
  {
    slug: "cloud-and-devops",
    title: "Cloud & DevOps",
    pageHeadline: "Cloud and DevOps services",
    seoTitle: "Cloud & DevOps Services | TechVenura",
    seoDescription:
      "Dependable cloud and DevOps services with automated releases, live uptime monitoring, cost optimisation and strong security checks.",
    short: "Dependable cloud hosting and automated releases that your team can trust.",
    description:
      "Keep your product fast and secure with right-sized cloud hosting, automated deployments and live uptime monitoring.",
    outcomes: [
      "Consistent uptime during busy traffic periods",
      "Safer releases without manual server changes",
      "Early alerts before issues affect customers",
    ],
    deliverables: [
      "Cloud setup and cost optimisation",
      "Automated build and release pipelines",
      "Live uptime monitoring and alerts",
      "Security checks and backups",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
