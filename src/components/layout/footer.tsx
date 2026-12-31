"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { socialIcons } from "@/components/brand/social-icons";
import { Button } from "@/components/ui/button";
import { LetterGrid } from "@/components/reveals/letter-grid";
import { Reveal } from "@/components/shared/motion-primitives";
import { footerData, type FooterLink, type FooterSocial } from "@/data/footer";
import { siteConfig } from "@/data/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly FooterLink[];
}) {
  return (
    <div>
      <p className="font-semibold text-foreground">
        {title}
      </p>
      <ul className="mt-4 space-y-3 text-[0.9375rem] text-muted-foreground lg:space-y-2 ">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              transitionTypes={["nav-forward"]}
              className="footer-link font-medium hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialButton({ social }: { social: FooterSocial }) {
  const Icon = socialIcons[social.label];
  const isLink = social.href.startsWith("http") || social.href.startsWith("/");
  const external = social.href.startsWith("http");
  const classes =
    "footer-social flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-white/[0.05] text-muted-foreground hover:border-[#60A5FA]/65 hover:text-foreground";

  if (!isLink) {
    return (
      <span
        role="img"
        aria-label={`${social.label} profile coming soon`}
        data-cursor-state="not-allowed"
        title={`${social.label} profile coming soon`}
        className="footer-social flex size-11 cursor-not-allowed items-center justify-center rounded-full border border-border bg-white/[0.03] text-muted-foreground opacity-55"
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
    );
  }

  const content = <Icon className="size-4" aria-hidden="true" />;

  if (external) {
    return (
      <a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.label}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={social.href} aria-label={social.label} className={classes}>
      {content}
    </Link>
  );
}

const noopSubscribe = () => () => {};

export function Footer() {
  const year = React.useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => siteConfig.copyrightYear,
  );

  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
      className="dark relative overflow-hidden border-t border-border bg-background text-foreground"
    >

      <div className="container-page relative pt-16 pb-6 sm:pt-20">

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <Reveal delay={0.04} y={24} className="max-sm:col-span-2">
            <div className="space-y-4">
              <Link href="/" aria-label="TechVenura home" className="inline-flex items-center">
                <Logo />
              </Link>
              <p className="max-w-xs text-[0.9375rem] text-muted-foreground">
                {footerData.description}
              </p>
              <div className="space-y-3 lg:space-y-1.5 text-[0.9375rem] text-muted-foreground">
                <a
                  href={footerData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link font-medium hover:text-foreground"
                >
                  WhatsApp: {footerData.whatsapp}
                </a>
                <a
                  href={`mailto:${footerData.email}`}
                  className="footer-link block font-medium hover:text-foreground"
                >
                  {footerData.email}
                </a>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {footerData.socials.map((social) => (
                  <SocialButton key={social.label} social={social} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.09} y={24}>
            <FooterColumn title="Services" links={footerData.services} />
          </Reveal>
          <Reveal delay={0.14} y={24}>
            <FooterColumn title="Solutions" links={footerData.solutions} />
          </Reveal>
          <Reveal delay={0.19} y={24}>
            <FooterColumn title="Company" links={footerData.company} />
          </Reveal>
        </div>

        <LetterGrid word="TECHVENURA" className="mt-14" />

        <div className="flex flex-col gap-3 pt-5 pb-20 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between xl:pb-4">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={backToTop}
            className="self-start text-foreground hover:bg-white/10 hover:text-accent sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
