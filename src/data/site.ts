const whatsappNumber = "918569885563";
const whatsappMessage = "Hi, how are you? I would like to discuss a project.";

export const siteConfig = {
  name: "TechVenura",
  copyrightYear: 2026,
  tagline: "Software your business can rely on.",
  description:
    "TechVenura builds fast websites, mobile apps, AI automation and cloud systems for growing businesses. Tell us about your project today.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://techvenura.com",
  email: "dyash6455@gmail.com",
  phone: "+91 8569885563",
  whatsapp: "+91 8569885563",
  whatsappMessage,
  whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  address: "",
  socials: {
    linkedin: "[social links]",
    x: "[social links]",
    github: "[social links]",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
