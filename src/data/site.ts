export const siteConfig = {
  name: "TechVenura",
  copyrightYear: 2026,
  tagline: "Flowing ideas into powerful software.",
  description:
    "TechVenura is a software agency crafting fast, resilient digital products with clarity and depth. We design, build, and scale web, mobile, and cloud solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://techvenura.com",
  email: "dyash6455@gmail.com",
  phone: "+91 8569885563",
  whatsapp: "+91 8569885563",
  whatsappHref: "https://wa.me/918569885563",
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
