"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
<<<<<<< Updated upstream
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import {
  AnimatedArrow,
  EASE_FLUID,
  Reveal,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
import { DropIcon } from "@/components/sections/drop-icon";
import {
  serviceDropOptions,
  type ServiceDropId,
} from "@/data/service-drop";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedArrow, EASE_FLUID } from "@/components/shared/motion-primitives";
import { DropIcon } from "@/components/sections/drop-icon";
import { serviceDropOptions, type ServiceDropId } from "@/data/service-drop";
>>>>>>> Stashed changes
import { cn } from "@/lib/utils";

interface DisciplineMeta {
  subtitle: string;
  figure: string;
  image: string;
  imageAlt: string;
  serviceHref: string;
  stack: [string, string, string];
  cadence: string;
}

const dropVisuals: Record<ServiceDropId, DisciplineMeta> = {
  website: {
    subtitle: "Fast websites that bring in leads",
    figure: "Concept 01: Web Development",
    image: "/images/editorial/project-atlas.jpg",
    imageAlt: "Modern engineered web application workspace",
    serviceHref: "/services/web-development",
    stack: ["Next.js", "Edge CDN", "Headless CMS"],
    cadence: "Built in weekly sprints",
  },
  mobile: {
    subtitle: "Apps for iOS and Android",
    figure: "Concept 02: Mobile Apps",
    image: "/images/editorial/project-pulse.jpg",
    imageAlt: "Minimal matte smartphone running crafted mobile interface",
    serviceHref: "/services/mobile-apps",
    stack: ["iOS & Android", "Offline Sync", "Store Release"],
    cadence: "Smooth cross-platform delivery",
  },
  automation: {
    subtitle: "Save your team hours every week",
    figure: "Concept 03: AI & Automation",
    image: "/images/editorial/studio-lounge.jpg",
    imageAlt: "Architectural engineering studio built for AI collaboration",
    serviceHref: "/services/ai-and-automation",
    stack: ["AI Copilots", "Workflows", "Telemetry"],
    cadence: "Measured operational time saved",
  },
  cloud: {
    subtitle: "Reliable hosting and safer releases",
    figure: "Concept 04: Cloud & DevOps",
    image: "/images/editorial/project-harbor.jpg",
    imageAlt: "Architectural twilight headquarters representing resilient cloud systems",
    serviceHref: "/services/cloud-and-devops",
    stack: ["CI/CD", "Zero-Downtime", "Observability"],
    cadence: "Monitored uptime and steady releases",
  },
};

export function ServiceDrop() {
<<<<<<< Updated upstream
  const [activeId, setActiveId] = React.useState<ServiceDropId>("website");
  const reduceMotion = useReducedMotion();

  const activeIndex = Math.max(
    0,
    serviceDropOptions.findIndex((item) => item.id === activeId),
  );
  const active = serviceDropOptions[activeIndex] ?? serviceDropOptions[0];
  const visual = dropVisuals[active.id];

  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#060A14] card-padding text-[#F8FAFC] shadow-[0_24px_70px_-28px_rgba(6,10,20,0.75)]">
        {/* Continuous current top thread */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--current-line)] to-transparent opacity-60"
        />

        {/* Header row: eyebrow + inline interactive indicator, 12px heading rhythm */}
        <div className="section-header-gap border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="size-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.16em] text-[var(--dark-surface-accent)] uppercase">
              Project Scope
            </p>
            <span className="text-xs text-[var(--dark-surface-muted)]" aria-hidden="true">·</span>
            <span className="text-xs font-medium text-[var(--dark-surface-muted)]">
              Interactive Guide
            </span>
            <span className="text-xs text-[var(--dark-surface-muted)]" aria-hidden="true">·</span>
            <span className="font-mono text-xs font-medium text-[var(--dark-surface-muted)]">
              0{activeIndex + 1} / 0{serviceDropOptions.length}
            </span>
          </div>
          <h2 className="mt-3 heading-h2 text-[var(--dark-surface-ink)]">
            What do you need to{" "}
            <span className="text-[var(--dark-surface-accent)]">build?</span>
          </h2>
        </div>

        {/* Asymmetrical workbench: flush top and bottom alignment without stretching cards */}
        <div className="grid items-stretch grid-gap lg:grid-cols-12">
          <LayoutGroup id="commission-index">
            <div
              role="tablist"
              aria-label="Choose the service you need"
              className="flex flex-col gap-3 lg:h-full lg:justify-between lg:col-span-5"
            >
              {serviceDropOptions.map((option, index) => {
                const isActive = option.id === activeId;
                const optVisual = dropVisuals[option.id];
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(option.id)}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none lg:min-h-24 lg:p-5",
                      isActive
                        ? "border-[#3B82F6]/60 bg-[#0C1322] text-[var(--dark-surface-ink)]"
                        : "border-white/10 bg-[#080E1B] text-[var(--dark-surface-muted)] hover:border-white/25 hover:text-[var(--dark-surface-ink)]",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-drop-active-rail"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className="absolute top-3 bottom-3 left-0 w-[2.5px] rounded-r-full bg-[var(--current-line)]"
                      />
                    )}

                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs font-bold tracking-wider transition-colors duration-200",
                          isActive
                            ? "text-[var(--dark-surface-accent)]"
                            : "text-[var(--dark-surface-muted)] group-hover:text-[var(--dark-surface-ink)]",
                        )}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={cn(
                          "relative flex size-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#3B82F6]/60",
                          isActive
                            ? "border-[#3B82F6]/45 bg-[#1D4ED8]/18 text-[var(--dark-surface-accent)]"
                            : "border-white/10 bg-white/[0.03] text-[var(--dark-surface-muted)] group-hover:bg-white/[0.07] group-hover:text-[var(--dark-surface-ink)]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-[#60A5FA]/35 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"
                        />
                        <DropIcon id={option.id} className="relative size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-base font-bold leading-tight text-inherit lg:text-xl">
                          {option.label}
                        </p>
                        <p className="mt-1 text-sm leading-tight text-[var(--dark-surface-muted)] lg:text-base">
                          {optVisual.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 transition-all duration-200",
                        isActive
                          ? "translate-x-0 text-[var(--dark-surface-accent)] opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-75",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="lg:col-span-7">
            <div
              aria-live="polite"
              className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0C1322] lg:h-full"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-[#060A14] lg:max-h-[144px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={
                      reduceMotion
                        ? false
                        : { clipPath: "inset(0 100% 0 0)", scale: 1.08, opacity: 0.4 }
                    }
                    animate={{ clipPath: "inset(0 0% 0 0)", scale: 1, opacity: 1 }}
                    exit={
                      reduceMotion
                        ? undefined
                        : { clipPath: "inset(0 0 0 100%)", scale: 1, opacity: 0.3 }
                    }
                    transition={{ duration: 0.52, ease: EASE_FLUID }}
                    className="relative size-full will-change-transform"
                  >
                    <Image
                      src={visual.image}
                      alt={visual.imageAlt}
                      fill
                      loading="lazy"
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="tv-photo-sharp object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C1322] via-[#0C1322]/35 to-transparent"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060A14]/85 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[var(--dark-surface-ink)]">
                    <Layers className="size-3 text-[var(--dark-surface-accent)]" aria-hidden="true" />
                    <span>{visual.figure}</span>
                  </span>

                  <div className="hidden flex-nowrap items-center gap-2 sm:flex">
                    {visual.stack.map((tech) => (
                      <span
                        key={tech}
                        className="whitespace-nowrap shrink-0 rounded-full border border-white/15 bg-[#060A14]/85 px-3 py-1 text-xs font-semibold text-[var(--dark-surface-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 lg:p-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_FLUID }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <p className="text-xs font-bold tracking-[0.16em] text-[var(--dark-surface-accent)] uppercase">
                          {active.eyebrow}
                        </p>
                        <span aria-hidden="true" className="text-xs text-[var(--dark-surface-muted)]">·</span>
                        <span className="text-xs font-medium text-[var(--dark-surface-muted)]">
                          {visual.cadence}
                        </span>
                      </div>

                      <h3 className="mt-2 font-heading text-xl font-bold leading-[1.2] tracking-tight text-[var(--dark-surface-ink)] sm:text-2xl">
                        {active.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-base leading-[1.6] text-[var(--dark-surface-muted)]">
                        {active.description}
                      </p>

                      <ul className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
                        {active.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#080E1B] px-3 py-2.5 text-xs font-medium leading-snug text-[var(--dark-surface-ink)]"
                          >
                            <Check className="mt-0.5 size-3.5 shrink-0 text-[var(--dark-surface-accent)]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <Magnetic strength={0.12}>
                          <Button asChild variant="inverse" size="default">
                            <Link href={active.href} transitionTypes={["nav-forward"]}>
                              <span>{active.ctaLabel}</span>
                              <AnimatedArrow />
                            </Link>
                          </Button>
                        </Magnetic>

                        <Link
                          href={visual.serviceHref}
                          transitionTypes={["nav-forward"]}
                          className="editorial-underline inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold leading-none text-[var(--dark-surface-muted)] transition-colors duration-200 hover:text-[var(--dark-surface-ink)]"
                        >
                          <span>Explore Service</span>
                          <AnimatedArrow className="size-3.5" />
                        </Link>
                      </div>

                      <p className="mt-3 text-xs font-medium text-[var(--dark-surface-muted)]">
                        Clear scope and fixed timeline
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
=======
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reduceMotion = useReducedMotion();

  const active = serviceDropOptions[activeIndex];
  const visual = visuals[active.id];

  return (
    <Section aria-labelledby="scope-heading">
      <SectionHeading
        split
        id="scope-heading"
        title="What do you need to build?"
        className="section-header-gap"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <ul className="border-t border-border lg:col-span-5">
          {serviceDropOptions.map((option, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={option.id} className="relative border-b border-border">
                {isActive && (
                  <motion.span
                    layoutId="scope-active"
                    transition={{ type: "spring", stiffness: 320, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-(--strand-a) to-(--strand-b)"
                  />
                )}
                <h3>
                  <button
                    id={`scope-button-${option.id}`}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`scope-details-${option.id}`}
                    onClick={() => setActiveIndex(index)}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <DropIcon
                      id={option.id}
                      className={cn(
                        "size-6 shrink-0 transition-colors duration-300",
                        isActive ? "text-accent" : "text-muted-foreground",
                      )}
                    />
                    <span
                      className={cn(
                        "font-heading text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug font-semibold tracking-[-0.015em] transition-colors duration-300",
                        isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                </h3>
                {/* Rows open and close together, so the list keeps its height. */}
                <div
                  id={`scope-details-${option.id}`}
                  role="region"
                  aria-labelledby={`scope-button-${option.id}`}
                  inert={!isActive}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-fluid)",
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="-mx-1 overflow-hidden px-1 sm:pl-11">
                    <p className="text-muted-foreground">{option.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {option.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check className="mt-1 size-4 shrink-0 text-current-line" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 pb-7">
                      <Button asChild>
                        <Link href={option.href} transitionTypes={["nav-forward"]}>
                          <span>{option.ctaLabel}</span>
                          <AnimatedArrow />
                        </Link>
                      </Button>
                      <Link
                        href={visuals[option.id].serviceHref}
                        transitionTypes={["nav-forward"]}
                        className="inline-flex min-h-11 items-center font-semibold"
                      >
                        <span className="editorial-underline">See {option.projectType}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={active.id}
              initial={reduceMotion ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
              animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.8, ease: [0.7, 0, 0.16, 1] }}
              className="absolute inset-0"
            >
              <motion.div
                initial={reduceMotion ? false : { scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: EASE_FLUID }}
                className="relative size-full"
              >
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
              <p className="dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-6 pt-20 pb-6 text-foreground sm:px-8 sm:pb-8">
                <span className="heading-h3 block max-w-md">{active.title}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
>>>>>>> Stashed changes
  );
}
