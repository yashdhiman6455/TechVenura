"use client";

import * as React from "react";
import Link from "next/link";
<<<<<<< Updated upstream
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
=======
>>>>>>> Stashed changes
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { socialIcons } from "@/components/brand/social-icons";
import { Button } from "@/components/ui/button";
<<<<<<< Updated upstream
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow, Reveal, ScrollGlowBackdrop } from "@/components/shared/motion-primitives";
=======
import { LetterGrid } from "@/components/reveals/letter-grid";
import { Reveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      <p className="text-xs font-bold tracking-[0.16em] text-[var(--dark-surface-accent)] uppercase">
=======
      <p className="font-semibold text-foreground">
>>>>>>> Stashed changes
        {title}
      </p>
      <ul className="mt-4 space-y-2.5 text-sm text-[var(--dark-surface-muted)]">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="footer-link font-medium hover:text-[var(--dark-surface-ink)]"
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
<<<<<<< Updated upstream
    "footer-social flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[var(--dark-surface-muted)] hover:border-[#60A5FA]/65 hover:text-[var(--dark-surface-ink)]";
=======
    "footer-social flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-white/[0.05] text-muted-foreground hover:border-[#60A5FA]/65 hover:text-foreground";
>>>>>>> Stashed changes

  if (!isLink) {
    return (
      <span
        role="img"
        aria-label={`${social.label} profile coming soon`}
        data-cursor-state="not-allowed"
        title={`${social.label} profile coming soon`}
<<<<<<< Updated upstream
        className="footer-social flex size-10 cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[var(--dark-surface-muted)] opacity-55"
=======
        className="footer-social flex size-10 cursor-not-allowed items-center justify-center rounded-full border border-border bg-white/[0.03] text-muted-foreground opacity-55"
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
  const reduceMotion = useReducedMotion();

=======
>>>>>>> Stashed changes
  const year = React.useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => siteConfig.copyrightYear,
  );

<<<<<<< Updated upstream
  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(180);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotBg = useMotionTemplate`radial-gradient(500px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.14), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

=======
>>>>>>> Stashed changes
  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
<<<<<<< Updated upstream
      onPointerMove={onPointerMove}
      className="site-footer relative overflow-hidden border-t border-white/10 bg-[var(--footer-bg)] text-[var(--dark-surface-ink)]"
    >
      <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
      <ScrollGlowBackdrop variant="cobalt" />
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotBg }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="container-page relative pt-10 pb-6 sm:pt-12 sm:pb-8">
        <Reveal y={22}>
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--dark-surface-accent)] uppercase">
                Work With Us
              </p>
              <p className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[var(--dark-surface-ink)] sm:text-2xl">
                Ready to turn your idea into software?
              </p>
            </div>
            <Magnetic strength={0.14} className="w-fit shrink-0">
              <Button asChild variant="inverse" size="default">
                <Link href="/contact" transitionTypes={["nav-forward"]}>
                  <span>Start a Project</span>
                  <AnimatedArrow />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
=======
      className="dark relative overflow-hidden border-t border-border bg-background text-foreground"
    >

      <div className="container-page relative pt-16 pb-6 sm:pt-20">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
>>>>>>> Stashed changes
          <Reveal delay={0.04} y={24}>
            <div className="space-y-4">
              <Link href="/" aria-label="TechVenura home" className="inline-flex items-center">
                <Logo variant="white" />
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-[var(--dark-surface-muted)]">
                {footerData.description}
              </p>
              <div className="space-y-1.5 text-sm text-[var(--dark-surface-muted)]">
                <a
                  href={footerData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link font-medium hover:text-[var(--dark-surface-ink)]"
                >
                  WhatsApp: {footerData.whatsapp}
                </a>
                <a
                  href={`mailto:${footerData.email}`}
                  className="footer-link block font-medium hover:text-[var(--dark-surface-ink)]"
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

<<<<<<< Updated upstream
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 pb-20 text-xs font-medium tracking-[0.12em] text-[var(--dark-surface-muted)] uppercase sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pb-4">
=======
        <LetterGrid word="TECHVENURA" className="mt-14" />

        <div className="flex flex-col gap-3 pt-5 pb-20 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pb-4">
>>>>>>> Stashed changes
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={backToTop}
<<<<<<< Updated upstream
            className="self-start text-xs font-semibold tracking-[0.12em] text-[var(--dark-surface-ink)] uppercase hover:bg-white/10 hover:text-[var(--dark-surface-accent)] sm:self-auto"
=======
            className="self-start text-foreground hover:bg-white/10 hover:text-accent sm:self-auto"
>>>>>>> Stashed changes
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
