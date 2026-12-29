"use client";

import * as React from "react";
import Link from "next/link";
import { Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Section } from "@/components/shared/section";
import { AnimatedArrow } from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { ServiceDrop } from "@/components/sections/service-drop";
import { cn } from "@/lib/utils";

const FLOW_NODES = [
  "Discovery",
  "UI & UX",
  "Engineering",
  "Cloud Launch",
] as const;

const UPPER_PATH = "M24 46 H148 C185 46 195 20 230 20 C265 20 275 46 312 46 H436";
const LOWER_PATH = "M24 46 H148 C185 46 195 72 230 72 C265 72 275 46 312 46 H436";

function HeroFlowStage() {
  return (
    <div
      aria-label="System delivery architecture blueprint"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A111F]/85 card-padding"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[var(--dark-surface-accent)]">
            <Layers className="size-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold tracking-[0.14em] text-[var(--dark-surface-muted)] uppercase">
            System Flow Blueprint
          </span>
        </div>
        <span className="text-xs font-semibold text-[var(--dark-surface-accent)]">
          01 — 04
        </span>
      </div>

      <div className="mt-4">
        <p className="font-heading text-xl font-bold leading-[1.2] tracking-tight text-[var(--dark-surface-ink)]">
          One unified delivery pipeline
        </p>
        <p className="mt-2 text-sm leading-[1.6] text-[var(--dark-surface-muted)]">
          Strategy, interface design, engineering, and cloud deployment connected inside one workflow.
        </p>

        <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060A14] p-4 sm:p-5">
          <svg viewBox="0 0 460 92" fill="none" aria-hidden="true" className="w-full">
            <path d={UPPER_PATH} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path d={LOWER_PATH} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path
              d={UPPER_PATH}
              stroke="#60A5FA"
              strokeOpacity="0.7"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d={LOWER_PATH}
              stroke="#2DD4BF"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <circle cx="24" cy="46" r="4.5" fill="#060A14" stroke="#60A5FA" strokeWidth="1.75" />
            <circle cx="230" cy="20" r="4" fill="#060A14" stroke="#60A5FA" strokeWidth="1.75" />
            <circle cx="230" cy="72" r="4" fill="#060A14" stroke="#2DD4BF" strokeWidth="1.75" />
            <circle cx="436" cy="46" r="4.5" fill="#2DD4BF" />
          </svg>

          <div className="mt-4 grid grid-cols-2 grid-gap sm:grid-cols-4">
            {FLOW_NODES.map((node, idx) => (
              <div
                key={node}
                className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-center"
              >
                <p className="text-xs font-bold tracking-wider text-[var(--dark-surface-accent)] uppercase">
                  0{idx + 1}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--dark-surface-ink)]">{node}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-[var(--dark-surface-muted)]">
          <Cpu className="size-4 shrink-0 text-[var(--dark-surface-accent)]" aria-hidden="true" />
          <span>Built to grow cleanly with your business</span>
        </div>
      </div>
    </div>
  );
}

const HEADLINE_WORDS = [
  "Web,",
  "mobile",
  "and",
  "AI",
  "software",
  "your",
  "business",
  "can",
  "rely",
  "on.",
];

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
        )
          .fromTo(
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
                <span className="text-xs font-semibold tracking-normal text-[var(--dark-surface-accent)]">
                  Web · Mobile · Design · AI · Cloud
                </span>
              </div>

              <h1
                aria-label="Web, mobile and AI software your business can rely on."
                className="mt-3 heading-h1 text-balance text-[var(--dark-surface-ink)]"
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
                            isHighlight && "text-[var(--dark-surface-accent)]",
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
                className="mt-4 max-w-xl text-base leading-[1.6] text-[var(--dark-surface-muted)]"
              >
                We design and build fast websites, mobile apps, AI automation and cloud systems.
                One team takes your project from first sketch to launch.
              </p>

              <div data-hero-actions className="mt-6 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.12}>
                  <Button asChild variant="inverse" size="lg">
                    <Link href="/contact" transitionTypes={["nav-forward"]}>
                      <span>Start a Project</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic strength={0.1}>
                  <Button asChild variant="inverse-outline" size="lg">
                    <Link href="/work" transitionTypes={["nav-forward"]}>
                      <span>View Our Work</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                </Magnetic>
              </div>

              <div className="mt-6 grid grid-cols-1 grid-gap border-t border-white/10 pt-6 sm:grid-cols-3">
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    Direct access
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    Talk directly to the people building your product
                  </p>
                </div>
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    One team
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    Design, development and launch, all handled together
                  </p>
                </div>
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    Clear scope
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    See working progress every week
                  </p>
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
