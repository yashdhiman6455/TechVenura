<<<<<<< Updated upstream
import { SectionHeading } from "@/components/shared/section-heading";
=======
"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
>>>>>>> Stashed changes

const steps = [
  {
    title: "Discover",
<<<<<<< Updated upstream
    text: "We learn your goals, users, and constraints, then align on a focused scope.",
=======
    text: "We align on your business goals, user needs and timeline before writing code.",
    output: "Clear scope map and build plan",
    image: "/images/editorial/studio-lounge.jpg",
>>>>>>> Stashed changes
  },
  {
    title: "Design",
<<<<<<< Updated upstream
    text: "Structure, flows, and visuals come together into a clear product direction.",
=======
    text: "You review clickable screens and flows early so the product feels intuitive.",
    output: "Clickable flows and UI system",
    image: "/images/editorial/project-atlas.jpg",
>>>>>>> Stashed changes
  },
  {
    title: "Build",
<<<<<<< Updated upstream
    text: "We engineer in clean iterations with performance and quality built in.",
=======
    text: "We build in weekly sprints with preview links so you test real progress.",
    output: "Working software previews every week",
    image: "/images/editorial/project-pulse.jpg",
>>>>>>> Stashed changes
  },
  {
    title: "Launch",
<<<<<<< Updated upstream
    text: "Thorough testing, smooth release, and a confident handover to production.",
=======
    text: "We test every key flow, launch carefully and give your team clear guides.",
    output: "Live product and handover guide",
    image: "/images/editorial/project-harbor.jpg",
>>>>>>> Stashed changes
  },
  {
    title: "Support",
<<<<<<< Updated upstream
    text: "Monitoring, improvements, and ongoing partnership as your product grows.",
=======
    text: "We monitor uptime, improve performance and add features as your business grows.",
    output: "Uptime monitoring and roadmap updates",
    image: "/images/editorial/process-support.jpg",
>>>>>>> Stashed changes
  },
];

export function ProcessSection() {
<<<<<<< Updated upstream
  return (
    <section className="py-20 sm:py-28" aria-labelledby="process-heading" data-gsap-process>
      <div className="container-page">
        <SectionHeading
          eyebrow="How we work"
          title="A process that keeps moving"
          description="Five clear stages designed to reduce uncertainty and keep momentum flowing."
          align="center"
          className="mb-14"
        />

        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-6 left-0 hidden h-16 w-full lg:block"
            data-gsap-process-line
          >
            <path
              d="M0 30C80 4 140 56 220 30S360 4 440 30S580 56 660 30S800 4 880 30S960 50 1000 30"
              fill="none"
              stroke="var(--border)"
              strokeWidth="3"
            />
            <path
              d="M0 30C80 4 140 56 220 30S360 4 440 30S580 56 660 30S800 4 880 30S960 50 1000 30"
              fill="none"
              stroke="url(#process-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              data-gsap-process-path
            />
            <defs>
              <linearGradient id="process-gradient" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1363DF" />
                <stop offset="50%" stopColor="#47B5FF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute top-3 bottom-3 left-5 w-0.5 bg-border lg:hidden" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-0.5 origin-top bg-gradient-to-b from-blue via-aqua to-cyan lg:hidden"
            data-gsap-process-mobile-line
          />

          <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="relative pl-14 lg:pl-0"
                data-gsap-process-step
              >
                <span className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border-2 border-primary/40 bg-background font-heading text-xs font-extrabold text-primary lg:static lg:mb-10 lg:size-14 lg:text-sm">
                  {step.number}
                </span>
                <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-[0_12px_36px_-26px_rgba(6,40,61,0.35)] sm:p-6">
                  <h3 className="font-heading text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
=======
  const listRef = React.useRef<HTMLOListElement>(null);
  const [active, setActive] = React.useState(0);
  const reduceMotion = useReducedMotion();

  // The stage crossing the middle of the screen drives the picture.
  React.useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <Section tone="muted" aria-labelledby="process-heading">
      <SectionHeading
        id="process-heading"
        title="Our software development process"
        description="Five clear stages, so you always know what happens next and what you'll receive."
      />

      <div className="mt-(--header-gap) grid gap-x-16 lg:mt-0 lg:grid-cols-12">
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-0 flex h-svh items-center">
            <div className="relative aspect-[4/3] max-h-[72svh] w-full overflow-hidden rounded-3xl bg-secondary">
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

        <ol ref={listRef} className="grid gap-14 lg:col-span-5 lg:gap-0">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className={cn(
                "flex flex-col justify-center transition-opacity duration-500 lg:min-h-[72svh] lg:first:min-h-svh lg:last:min-h-svh",
                index !== active && "lg:opacity-90",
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
    </section>
  );
}
