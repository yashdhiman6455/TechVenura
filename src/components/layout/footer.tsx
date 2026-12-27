"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { socialIcons } from "@/components/brand/social-icons";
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
      <h2 className="font-heading text-sm font-bold tracking-wider text-aqua uppercase">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm text-foam/80">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="footer-link rounded-sm hover:text-white">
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
    "footer-social flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-foam/85 hover:border-aqua/60 hover:bg-aqua/15 hover:text-white";

  if (!isLink) {
    return (
      <span
        role="img"
        aria-label={`${social.label} link placeholder`}
        title={`Add ${social.label} link in src/data/footer.ts`}
        className={classes}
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

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const wavePath =
  "M-120 44Q-60 24 0 44T120 44T240 44T360 44T480 44T600 44T720 44T840 44T960 44T1080 44T1200 44T1320 44V240H-120Z";
const brandTextProps = {
  x: 600,
  y: 148,
  textAnchor: "middle" as const,
  textLength: 1170,
  lengthAdjust: "spacingAndGlyphs" as const,
  fontSize: 170,
  fontWeight: 800,
  fontFamily: "var(--font-heading), sans-serif",
  letterSpacing: -4,
  children: "TECHVENURA",
};

export function Footer() {
  const footerRef = React.useRef<HTMLElement>(null);
  const brandRef = React.useRef<HTMLDivElement>(null);
  const reduced = React.useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const year = React.useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => siteConfig.copyrightYear,
  );

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "start 45%"],
  });
  const waveFill = useTransform(scrollYProgress, [0, 1], [180, 0]);

  const cursorX = useSpring(useMotionValue(600), { stiffness: 140, damping: 22 });
  const cursorY = useSpring(useMotionValue(90), { stiffness: 140, damping: 22 });
  const cursorOpacity = useMotionValue(0);

  React.useEffect(() => {
    if (reduced) {
      cursorOpacity.set(0);
      return;
    }
    const el = brandRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      cursorX.set(((event.clientX - rect.left) / rect.width) * 1200);
      cursorY.set(((event.clientY - rect.top) / rect.height) * 180);
      cursorOpacity.set(0.85);
    };
    const onLeave = () => cursorOpacity.set(0);

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, cursorX, cursorY, cursorOpacity]);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="site-footer relative mt-24 overflow-hidden bg-[var(--footer-bg)] pb-24 text-foam sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-aqua/10 to-transparent"
      />

      <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="space-y-5">
          <Link href="/" aria-label="TechVenura home" className="inline-block rounded-xl">
            <Logo variant="white" ripple />
          </Link>
          <p className="text-sm leading-relaxed text-foam/75">{footerData.description}</p>
          <div className="space-y-1.5 text-sm text-foam/85">
            <a
              href={footerData.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link rounded-sm hover:text-white"
            >
              WhatsApp: {footerData.whatsapp}
            </a>
            <a
              href={`mailto:${footerData.email}`}
              className="footer-link block rounded-sm hover:text-white"
            >
              {footerData.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            {footerData.socials.map((social) => (
              <SocialButton key={social.label} social={social} />
            ))}
          </div>
        </div>

        <FooterColumn title="Services" links={footerData.services} />
        <FooterColumn title="Solutions" links={footerData.solutions} />
        <FooterColumn title="Company" links={footerData.company} />
      </div>

      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="relative block h-12 w-full sm:h-20"
      >
        <defs>
          <linearGradient id="footer-divider-stroke" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#47B5FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1363DF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="footer-divider-fill" x1="0" y1="0" x2="0" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#47B5FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#47B5FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 40C240 78 480 2 720 40S1200 78 1440 40"
          fill="none"
          stroke="url(#footer-divider-stroke)"
          strokeWidth="2.5"
        />
        <path
          d="M0 40C240 78 480 2 720 40S1200 78 1440 40V80H0Z"
          fill="url(#footer-divider-fill)"
        />
      </svg>

      <div ref={brandRef} className="container-page relative pt-2 pb-10 sm:pb-14">
        <svg viewBox="0 0 1200 180" className="block w-full" role="img" aria-label="TechVenura">
          <defs>
            <linearGradient id="brand-gradient" x1="0" y1="180" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="45%" stopColor="#47B5FF" />
              <stop offset="100%" stopColor="#1363DF" />
            </linearGradient>
            <linearGradient id="brand-base-gradient" x1="0" y1="180" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1363DF" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id="brand-cursor-light" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4FAFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F4FAFF" stopOpacity="0" />
            </radialGradient>
            <clipPath id="brand-text-clip">
              <text {...brandTextProps} />
            </clipPath>
          </defs>

          <text {...brandTextProps} fill="url(#brand-base-gradient)" />

          <g clipPath="url(#brand-text-clip)">
            <motion.g style={{ y: reduced ? 0 : waveFill }}>
              <g className="tv-footer-wave">
                <path d={wavePath} fill="url(#brand-gradient)" />
              </g>
              <rect x="-120" y="60" width="1440" height="180" fill="url(#brand-gradient)" />
            </motion.g>
            {!reduced && (
              <motion.ellipse
                cx={cursorX}
                cy={cursorY}
                rx="190"
                ry="115"
                fill="url(#brand-cursor-light)"
                style={{ opacity: cursorOpacity }}
              />
            )}
          </g>
        </svg>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 pb-24 text-xs text-foam/60 sm:flex-row sm:items-center sm:justify-between sm:pb-20">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={backToTop}
            className="footer-link inline-flex items-center gap-1.5 self-start rounded-sm font-semibold text-foam/85 hover:text-white sm:self-auto"
          >
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
