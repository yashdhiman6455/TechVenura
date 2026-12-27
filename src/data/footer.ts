import { siteConfig } from "@/data/site";

export type FooterLink = { label: string; href: string };
export type FooterSocial = {
  label: "LinkedIn" | "Instagram" | "Facebook" | "WhatsApp";
  href: string;
};

export const footerData = {
  description: "Fast, calm software for growing businesses.",
  whatsapp: siteConfig.whatsapp,
  whatsappHref: siteConfig.whatsappHref,
  email: siteConfig.email,
  socials: [
    { label: "LinkedIn", href: "[social links]" },
    { label: "Instagram", href: "[social links]" },
    { label: "Facebook", href: "[social links]" },
    { label: "WhatsApp", href: siteConfig.whatsappHref },
  ] satisfies FooterSocial[],
  services: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile Apps", href: "/services/mobile-apps" },
    { label: "UI/UX Design", href: "/services/ui-ux-design" },
    { label: "AI and Automation", href: "/services/ai-and-automation" },
    { label: "Cloud and DevOps", href: "/services/cloud-and-devops" },
  ] satisfies FooterLink[],
  solutions: [
    { label: "Business Websites", href: "/services/web-development" },
    { label: "E-commerce", href: "/services/web-development" },
    { label: "Dashboards", href: "/services/ui-ux-design" },
    { label: "Custom Software", href: "/contact?type=website" },
  ] satisfies FooterLink[],
  company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ] satisfies FooterLink[],
};
