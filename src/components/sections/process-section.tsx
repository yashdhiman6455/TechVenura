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
    text: "We align on your business goals, user needs and timeline before writing code.",
    output: "Clear scope map and build plan",
    image: "/images/editorial/studio-lounge.jpg",
<<<<<<< Updated upstream
    caption: "Stage 01: Discovery",
=======
>>>>>>> Stashed changes
  },
  {
    number: "02",
    title: "Design",
    text: "You review clickable screens and flows early so the product feels intuitive.",
    output: "Clickable flows and UI system",
    image: "/images/editorial/project-atlas.jpg",
<<<<<<< Updated upstream
    caption: "Stage 02: Product Design",
=======
>>>>>>> Stashed changes
  },
  {
    number: "03",
    title: "Build",
    text: "We build in weekly sprints with preview links so you test real progress.",
    output: "Working software previews every week",
    image: "/images/editorial/project-pulse.jpg",
<<<<<<< Updated upstream
    caption: "Stage 03: Engineering",
=======
>>>>>>> Stashed changes
  },
  {
    number: "04",
    title: "Launch",
    text: "We test every key flow, launch carefully and give your team clear guides.",
    output: "Live product and handover guide",
    image: "/images/editorial/project-harbor.jpg",
<<<<<<< Updated upstream
    caption: "Stage 04: Launch",
=======
>>>>>>> Stashed changes
  },
  {
    number: "05",
    title: "Support",
    text: "We monitor uptime, improve performance and add features as your business grows.",
    output: "Uptime monitoring and roadmap updates",
    image: "/images/editorial/process-support.jpg",
<<<<<<< Updated upstream
    caption: "Stage 05: Ongoing Care",
=======
>>>>>>> Stashed changes
  },
];

export function ProcessSection() {
<<<<<<< Updated upstream
  const sectionRef = React.useRef<HTMLElement>(null);
  const previewPinRef = React.useRef<HTMLDivElement>(null);
  const previewImageRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
=======
  const listRef = React.useRef<HTMLOListElement>(null);
  const [active, setActive] = React.useState(0);
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
    <Section ref={sectionRef} aria-labelledby="process-heading">
      <div className="section-header-gap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Process"
          title="Our software development process"
          italicPhrase="development process"
          description="Five clear stages, so you always know what happens next and what you'll receive."
          className="max-w-2xl"
        />
        <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase shrink-0">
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
                  <span className="text-accent">
                    {active.number} · {active.title}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2" aria-hidden="true">
                  {stages.map((stage, idx) => (
                    <span
                      key={stage.number}
                      className={cn(
                        "h-1.5 rounded-full transition-colors duration-300",
                        idx <= activeIndex ? "bg-accent" : "bg-secondary",
                      )}
                    />
                  ))}
                </div>

                <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
                  <div ref={previewImageRef} className="relative size-full will-change-transform">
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
                  <span className="text-xs font-semibold text-foreground">{active.output}</span>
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
                  aria-pressed={isActive}
                  aria-current={isActive ? "step" : undefined}
                  whileHover={reduceMotion ? undefined : { x: 4 }}
                  transition={SPRING_SNAPPY}
                  className={cn(
                    "relative min-h-11 w-full cursor-pointer rounded-2xl border card-padding text-left transition-all duration-250 focus-visible:outline-none",
                    isActive
                      ? "border-accent bg-card opacity-100 shadow-[0_16px_45px_-24px_rgba(11,18,32,0.18)]"
                      : "border-border bg-card/60 opacity-85 hover:border-foreground/25 hover:bg-card hover:opacity-100",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={cn(
                          "text-xs font-bold tracking-[0.16em]",
                          isActive ? "text-accent" : "text-muted-foreground",
                        )}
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
                          className={cn(
                            "mt-3 text-xs font-semibold",
                            isActive ? "text-accent" : "text-muted-foreground",
                          )}
                        >
                          You receive: {stage.output}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1.5 size-2.5 shrink-0 rounded-full transition-colors",
                        isActive ? "bg-accent ring-4 ring-accent/20" : "bg-border",
                      )}
                    />
                  </div>
                </motion.button>
              </ScrollScene>
            );
          })}
        </div>
=======
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <Section tone="muted" aria-labelledby="process-heading">
      <SectionHeading
        split
        id="process-heading"
        title="Our software development process"
        description="Five clear stages, so you always know what happens next and what you'll receive."
      />

      <div className="mt-(--header-gap) grid gap-x-16 lg:grid-cols-12">
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-24">
            <div className="relative h-[min(36rem,calc(100svh-8rem))] w-full overflow-hidden rounded-3xl bg-secondary">
              {stages.map((stage, index) => {
                const shown = index <= active;
                return (
                  <motion.div
                    key={stage.title}
                    aria-hidden="true"
                    initial={false}
                    animate={
                      reduceMotion
                        ? { opacity: shown ? 1 : 0 }
                        : { clipPath: shown ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }
                    }
                    transition={{ duration: 0.95, ease: [0.7, 0, 0.16, 1] }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      initial={false}
                      animate={{ scale: shown || reduceMotion ? 1 : 1.25 }}
                      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                      className="relative size-full"
                    >
                      <Image
                        src={stage.image}
                        alt=""
                        fill
                        quality={95}
                        sizes="58vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <ol ref={listRef} className="grid gap-14 lg:col-span-5 lg:gap-0 lg:border-t lg:border-border">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className={cn(
                "relative flex flex-col lg:border-b lg:border-border lg:py-9",
              )}
            >
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-secondary lg:hidden">
                <Image
                  src={stage.image}
                  alt=""
                  fill
                  quality={95}
                  sizes="(max-width: 1023px) 100vw, 1px"
                  className="object-cover"
                />
              </div>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-px hidden h-0.5 origin-left bg-gradient-to-r from-(--strand-a) to-(--strand-b) transition-transform duration-700 ease-(--ease-fluid) lg:block",
                  index === active ? "scale-x-100" : "scale-x-0",
                )}
              />
              <p className="text-[0.9375rem] font-semibold text-accent">
                Stage {index + 1} of {stages.length}
              </p>
              <h3 className="mt-2 text-[clamp(1.5rem,1.25rem+1.1vw,2.25rem)] leading-tight font-semibold tracking-[-0.022em]">
                {stage.title}
              </h3>
              <p className="mt-3 max-w-md text-lead text-muted-foreground">{stage.text}</p>
              <p className="mt-5 max-w-md">
                <span className="text-muted-foreground">You receive: </span>
                <span className="font-semibold">{stage.output}</span>
              </p>
            </li>
          ))}
        </ol>
>>>>>>> Stashed changes
      </div>
    </Section>
  );
}
