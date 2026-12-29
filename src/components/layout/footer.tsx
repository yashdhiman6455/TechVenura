"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { socialIcons } from "@/components/brand/social-icons";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow, Reveal, ScrollGlowBackdrop } from "@/components/shared/motion-primitives";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/motion";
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
      <p className="text-xs font-bold tracking-[0.16em] text-[#38BDF8] uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="footer-link font-medium hover:text-white">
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
    "footer-social flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#CBD5E1] hover:border-[#38BDF8]/65 hover:text-white";

  if (!isLink) {
    return (
      <span
        role="img"
        aria-label={`${social.label} profile coming soon`}
        data-cursor-state="not-allowed"
        title={`${social.label} profile coming soon`}
        className="footer-social flex size-10 cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#64748B] opacity-70"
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
  const footerRef = React.useRef<HTMLElement>(null);
  const wordmarkRef = React.useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();

  const year = React.useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => siteConfig.copyrightYear,
  );

  useGSAP(
    () => {
      ensureGsapRegistered();
      const footer = footerRef.current;
      const wordmark = wordmarkRef.current;
      if (!footer || !wordmark) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordmark,
          { y: 96, scale: 0.88, opacity: 0.2 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top 96%",
              end: "top 40%",
              scrub: 0.7,
            },
          },
        );
      });
    },
    { scope: footerRef },
  );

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

  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      onPointerMove={onPointerMove}
      className="site-footer relative overflow-hidden border-t border-white/10 bg-[var(--footer-bg)] text-[#F8FAFC]"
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

      <div className="container-page relative pt-10 pb-5 sm:pt-12">
        <Reveal y={22}>
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#2DD4BF] uppercase">
                Work With Us
              </p>
              <p className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#F8FAFC] sm:text-2xl">
                Ready to turn your idea into software?
              </p>
            </div>
            <Magnetic strength={0.14} className="w-fit shrink-0">
              <Button
                asChild
                size="default"
                className="bg-[#F8FAFC] text-[#06101E] hover:bg-[#E2E8F0]"
              >
                <Link href="/contact" transitionTypes={["nav-forward"]}>
                  <span>Start a Project</span>
                  <AnimatedArrow />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <Reveal delay={0.04} y={24}>
            <div className="space-y-4">
              <Link href="/" aria-label="TechVenura home" className="inline-flex items-center">
                <Logo variant="white" />
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-[#CBD5E1]">
                {footerData.description}
              </p>
              <div className="space-y-1.5 text-sm text-[#E2E8F0]">
                <a
                  href={footerData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link font-medium hover:text-white"
                >
                  WhatsApp: {footerData.whatsapp}
                </a>
                <a
                  href={`mailto:${footerData.email}`}
                  className="footer-link block font-medium hover:text-white"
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

        <div className="mt-8 border-t border-white/10 pt-6 pb-3 sm:mt-10 sm:pt-8 sm:pb-4">
          <p
            ref={wordmarkRef}
            className="text-center font-heading text-[clamp(2.5rem,10vw,7.75rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#F8FAFC]/90 select-none will-change-transform"
          >
            Tech<span className="bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF] bg-clip-text text-transparent">Venura</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 pb-20 text-xs font-medium tracking-[0.12em] text-[#CBD5E1] uppercase sm:flex-row sm:items-center sm:justify-between sm:pb-4">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={backToTop}
            className="footer-link inline-flex items-center gap-2 self-start font-semibold text-[#F8FAFC] hover:text-[#38BDF8] sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
