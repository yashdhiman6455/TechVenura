"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Cloud,
  Cpu,
  Globe,
  Layers,
  Play,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Section } from "@/components/shared/section";
import {
  AnimatedArrow,
  EASE_FLUID,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { ServiceDrop } from "@/components/sections/service-drop";
import { cn } from "@/lib/utils";

const stageModes = [
  {
    id: "web",
    label: "Web",
    icon: Globe,
    title: "Web Development",
    subtitle: "Fast pages that convert visitors into leads, with clean APIs.",
    nodes: ["Fast Pages", "Lead Forms", "Clean APIs", "CMS Setup"],
    href: "/contact?type=website",
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    title: "Mobile Apps",
    subtitle: "Reliable iOS and Android apps built for daily use and offline speed.",
    nodes: ["iOS & Android", "Offline Sync", "Push Alerts", "Store Care"],
    href: "/contact?type=mobile",
  },
  {
    id: "ai",
    label: "AI",
    icon: Sparkles,
    title: "AI & Automation",
    subtitle: "Custom tools that automate manual work while keeping people in control.",
    nodes: ["Task Audit", "Smart Triage", "Human Review", "Quality Checks"],
    href: "/contact?type=automation",
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    title: "Cloud & DevOps",
    subtitle: "Automated releases and monitoring that keep systems steady under traffic.",
    nodes: ["Auto Deploys", "Scaling", "Access Guard", "Live Alerts"],
    href: "/contact?type=cloud",
  },
] as const;

const UPPER_PATH = "M24 46 H148 C185 46 195 20 230 20 C265 20 275 46 312 46 H436";
const LOWER_PATH = "M24 46 H148 C185 46 195 72 230 72 C265 72 275 46 312 46 H436";

function HeroFlowStage() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reduceMotion = useReducedMotion();

  const active = stageModes[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0B1220] card-padding shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[#60A5FA]">
            <Layers className="size-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold tracking-[0.14em] text-[#CBD5E1] uppercase">
            Architecture Preview
          </span>
        </div>

        <LayoutGroup id="hero-stage-tabs">
          <div
            role="tablist"
            aria-label="System architecture preview"
            className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-[#060A14] p-1"
          >
            {stageModes.map((mode, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative z-10 inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold leading-none transition-colors duration-200 focus-visible:outline-none",
                    isSelected ? "text-[#FFFFFF]" : "text-[#CBD5E1] hover:text-[#F8FAFC]",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-stage-tab"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-[#1D4ED8]"
                    />
                  )}
                  {mode.label}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="mt-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_FLUID }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-xl font-bold leading-[1.15] tracking-tight text-[#F8FAFC] sm:text-2xl">
                  {active.title}
                </h2>
                <p className="mt-2 text-base leading-[1.6] text-[#CBD5E1]">
                  {active.subtitle}
                </p>
              </div>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#1D4ED8]/15 text-[#60A5FA]">
                <ActiveIcon className="size-5" aria-hidden="true" />
              </span>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060A14] p-4 sm:p-5">
              <svg viewBox="0 0 460 92" fill="none" aria-hidden="true" className="w-full">
                <path d={UPPER_PATH} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                <path d={LOWER_PATH} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />

                <motion.path
                  d={UPPER_PATH}
                  stroke="#2DD4BF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: EASE_FLUID }}
                />
                <motion.path
                  d={LOWER_PATH}
                  stroke="#2DD4BF"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 0.65 }}
                  transition={{ duration: 0.72, delay: 0.08, ease: EASE_FLUID }}
                />

                {!reduceMotion && (
                  <motion.circle
                    r="3.5"
                    fill="#2DD4BF"
                    style={{ offsetPath: `path('${UPPER_PATH}')` }}
                    initial={{ offsetDistance: "0%", opacity: 0 }}
                    animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}

                <circle cx="24" cy="46" r="4.5" fill="#060A14" stroke="#2DD4BF" strokeWidth="1.75" />
                <circle cx="230" cy="20" r="4" fill="#060A14" stroke="#2DD4BF" strokeWidth="1.75" />
                <circle cx="230" cy="72" r="4" fill="#060A14" stroke="#2DD4BF" strokeWidth="1.75" />
                <circle cx="436" cy="46" r="4.5" fill="#2DD4BF" />
              </svg>

              <div className="mt-4 grid grid-cols-2 grid-gap sm:grid-cols-4">
                {active.nodes.map((node, idx) => (
                  <div
                    key={node}
                    className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-center transition-colors duration-200 hover:border-[#3B82F6]/45"
                  >
                    <p className="text-[10px] font-bold tracking-widest text-[#60A5FA] uppercase">
                      0{idx + 1}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">{node}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                <Cpu className="size-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>Built to grow with your business</span>
              </div>
              <Link
                href={active.href}
                transitionTypes={["nav-forward"]}
                className="group inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold leading-none text-[#60A5FA] transition-colors duration-200 hover:text-white"
              >
                <span>Start a Project</span>
                <AnimatedArrow className="size-3.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const HEADLINE_WORDS = ["Web,", "mobile", "and", "AI", "software", "your", "business", "can", "rely", "on."];

export function Hero() {
  const heroRef = React.useRef<HTMLElement>(null);
  const stageWrapRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const hero = heroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: MOTION.ease.fluid } });

        tl.fromTo(
          "[data-hero-eyebrow]",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0,
        ).fromTo(
          "[data-hero-word]",
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.05,
            clearProps: "transform",
          },
          0.06,
        )
          .fromTo(
            "[data-hero-sub]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" },
            0.22,
          )
          .fromTo(
            "[data-hero-actions]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" },
            0.32,
          )
          .fromTo(
            stageWrapRef.current,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, clearProps: "transform" },
            0.16,
          )
          .fromTo(
            "[data-hero-stat]",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, clearProps: "transform" },
            0.4,
          );
      });
    },
    { scope: heroRef },
  );

  return (
    <>
      <Section
        ref={heroRef}
        tone="dark"
        bordered="bottom"
        container={false}
        className="overflow-hidden border-white/10"
      >
        {/* Subtle directional top depth + quiet architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(29,78,216,0.14),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
        />

        <div className="container-page relative">
        <div className="grid items-center grid-gap lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div data-hero-eyebrow className="inline-flex items-center gap-3">
              <span className="inline-block size-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.16em] text-[#93C5FD] uppercase">
                Web · Mobile · Design · AI · Cloud
              </span>
            </div>

            <h1
              aria-label="Web, mobile and AI software your business can rely on."
              className="mt-3 heading-h1 text-balance text-[#F8FAFC]"
            >
              {HEADLINE_WORDS.map((word, idx) => {
                const isHighlight = idx >= 8;
                return (
                  <React.Fragment key={`${word}-${idx}`}>
                    <span
                      aria-hidden="true"
                      className="inline-block overflow-hidden align-baseline pb-[0.06em] -mb-[0.06em]"
                    >
                      <span
                        data-hero-word
                        className={cn(
                          "inline-block will-change-transform",
                          isHighlight && "text-[#60A5FA]",
                        )}
                      >
                        {word}
                      </span>
                    </span>
                    {idx < HEADLINE_WORDS.length - 1 ? " " : ""}
                  </React.Fragment>
                );
              })}
            </h1>

            <p
              data-hero-sub
              className="mt-4 max-w-xl text-base leading-[1.6] text-[#CBD5E1]"
            >
              We design and build fast websites, mobile apps, AI automation and cloud systems.
              One team takes your project from first sketch to launch.
            </p>

            <div data-hero-actions className="mt-6 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.12}>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F8FAFC] text-[#060A14] hover:bg-[#E2E8F0]"
                >
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a Project</span>
                    <AnimatedArrow />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic strength={0.1}>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-transparent text-[#F8FAFC] hover:border-white/45 hover:bg-white/[0.06]"
                >
                  <Link href="/work" transitionTypes={["nav-forward"]}>
                    <Play className="size-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>View Our Work</span>
                  </Link>
                </Button>
              </Magnetic>
            </div>

            <div className="mt-6 grid grid-cols-1 grid-gap border-t border-white/10 pt-6 sm:grid-cols-3">
              <div data-hero-stat>
                <p className="font-heading text-lg font-bold text-[#60A5FA]">Direct access</p>
                <p className="mt-1 text-sm text-[#CBD5E1]">Talk directly to the people building your product</p>
              </div>
              <div data-hero-stat>
                <p className="font-heading text-lg font-bold text-[#60A5FA]">One team</p>
                <p className="mt-1 text-sm text-[#CBD5E1]">Design, development and launch, all handled together</p>
              </div>
              <div data-hero-stat>
                <p className="font-heading text-lg font-bold text-[#60A5FA]">Clear scope</p>
                <p className="mt-1 text-sm text-[#CBD5E1]">See working progress every week</p>
              </div>
            </div>
          </div>

          <div id="hero-visual-slot" ref={stageWrapRef} className="lg:col-span-6">
            <HeroFlowStage />
          </div>
        </div>
        </div>
      </Section>

      <Section tone="stone" bordered="bottom">
        <ServiceDrop />
      </Section>
    </>
  );
}
