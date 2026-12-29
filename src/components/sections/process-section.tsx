"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  EASE_FLUID,
  ScrollApertureReveal,
  ScrollScene,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
import { gsap, ScrollTrigger, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

const stages = [
  {
    number: "01",
    title: "Discover",
    accent: "#2563EB",
    text: "We align on your business goals, user needs and timeline before writing code.",
    output: "Clear scope map and build plan",
    image: "/images/editorial/studio-lounge.jpg",
    caption: "Stage 01: Discovery",
  },
  {
    number: "02",
    title: "Design",
    accent: "#7C3AED",
    text: "You review clickable screens and flows early so the product feels intuitive.",
    output: "Clickable flows and UI system",
    image: "/images/editorial/project-atlas.jpg",
    caption: "Stage 02: Product Design",
  },
  {
    number: "03",
    title: "Build",
    accent: "#0D9488",
    text: "We build in weekly sprints with preview links so you test real progress.",
    output: "Working software previews every week",
    image: "/images/editorial/project-pulse.jpg",
    caption: "Stage 03: Engineering",
  },
  {
    number: "04",
    title: "Launch",
    accent: "#D97706",
    text: "We test every key flow, launch carefully and give your team clear guides.",
    output: "Live product and handover guide",
    image: "/images/editorial/project-harbor.jpg",
    caption: "Stage 04: Launch",
  },
  {
    number: "05",
    title: "Support",
    accent: "#0284C7",
    text: "We monitor uptime, improve performance and add features as your business grows.",
    output: "Uptime monitoring and roadmap updates",
    image: "/images/editorial/project-atlas.jpg",
    caption: "Stage 05: Ongoing Care",
  },
];

export function ProcessSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const previewPinRef = React.useRef<HTMLDivElement>(null);
  const previewImageRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      ensureGsapRegistered();
      const section = sectionRef.current;
      const previewPin = previewPinRef.current;
      const list = listRef.current;
      if (!section || !previewPin || !list) return;

      const stageButtons = list.querySelectorAll<HTMLElement>("[data-process-stage]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        stageButtons.forEach((btn, idx) => {
          ScrollTrigger.create({
            trigger: btn,
            start: "top 56%",
            end: "bottom 56%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });

        if (previewImageRef.current) {
          gsap.fromTo(
            previewImageRef.current,
            { yPercent: -10, scale: 1.12 },
            {
              yPercent: 10,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: list,
                start: "top 85%",
                end: "bottom 15%",
                scrub: 0.75,
              },
            },
          );
        }
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (list.offsetHeight - previewPin.offsetHeight < 24) return;
        ScrollTrigger.create({
          trigger: list,
          pin: previewPin,
          start: "top 92px",
          end: () => `+=${Math.max(1, list.offsetHeight - previewPin.offsetHeight)}`,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });
    },
    { scope: sectionRef },
  );

  const active = stages[activeIndex];

  return (
    <Section
      ref={sectionRef}
      aria-labelledby="process-heading"
    >
      <div className="section-header-gap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Process"
          title="Our software development process"
          italicPhrase="development process"
          description="Five clear stages, so you always know what happens next and what you'll receive."
          className="max-w-2xl"
        />
        <p style={{ color: active.accent }} className="text-xs font-bold tracking-[0.18em] uppercase shrink-0">
          Stage {active.number} / 05
        </p>
      </div>

      <div className="grid items-start grid-gap lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div ref={previewPinRef}>
            <ScrollApertureReveal>
              <div className="rounded-2xl border border-border bg-card card-padding shadow-[0_20px_60px_-34px_rgba(11,18,32,0.18)]">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  <span>Stage Output</span>
                  <span style={{ color: active.accent }}>{active.number} · {active.title}</span>
                </div>

                <div className="grid grid-cols-5 gap-2" aria-hidden="true">
                  {stages.map((stage, idx) => (
                    <span
                      key={stage.number}
                      style={{
                        backgroundColor: idx <= activeIndex ? active.accent : undefined,
                      }}
                      className={cn(
                        "h-1.5 rounded-full transition-colors duration-300",
                        idx > activeIndex && "bg-secondary",
                      )}
                    />
                  ))}
                </div>

                <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
                  <div
                    ref={previewImageRef}
                    className="relative size-full will-change-transform"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={active.number}
                        initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.38, ease: EASE_FLUID }}
                        className="relative size-full"
                      >
                        <Image
                          src={active.image}
                          alt={`${active.title} stage photograph`}
                          fill
                          quality={95}
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="tv-photo-sharp object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted-foreground">
                    {active.caption}
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {active.output}
                  </span>
                </div>
              </div>
            </ScrollApertureReveal>
          </div>
        </div>

        <div ref={listRef} className="grid grid-gap lg:col-span-6">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <ScrollScene
                key={stage.number}
                from="bottom"
                distance={64 + idx * 14}
                yOffset={42}
              >
                <motion.button
                  data-process-stage
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  whileHover={reduceMotion ? undefined : { x: 4 }}
                  transition={SPRING_SNAPPY}
                  style={isActive ? { borderColor: `${stage.accent}88` } : undefined}
                  className={cn(
                    "relative min-h-11 w-full cursor-pointer rounded-2xl border card-padding text-left transition-all duration-250 focus-visible:outline-none",
                    isActive
                      ? "bg-card shadow-[0_16px_45px_-24px_rgba(11,18,32,0.18)]"
                      : "border-border bg-card/70 hover:border-foreground/25 hover:bg-card",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        style={{ color: isActive ? stage.accent : undefined }}
                        className="text-xs font-bold tracking-[0.16em] text-muted-foreground"
                      >
                        {stage.number}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold tracking-tight sm:text-xl">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-base leading-[1.6] text-muted-foreground">
                          {stage.text}
                        </p>
                        <p
                          style={{ color: isActive ? stage.accent : undefined }}
                          className="mt-3 text-xs font-semibold text-muted-foreground"
                        >
                          You receive: {stage.output}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: isActive ? stage.accent : undefined }}
                      className={cn(
                        "mt-1.5 size-2.5 shrink-0 rounded-full transition-colors",
                        !isActive && "bg-border",
                      )}
                    />
                  </div>
                </motion.button>
              </ScrollScene>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
