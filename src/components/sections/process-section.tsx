"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ParallaxLayer } from "@/components/shared/editorial-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TracingBeam } from "@/components/premium/tracing-beam";
import { cn } from "@/lib/utils";

const stages = [
  {
    title: "Discover",
    text: "We align on your business goals, user needs and timeline before writing code.",
    output: "Clear scope map and build plan",
    image: "/images/editorial/studio-lounge.jpg",
  },
  {
    title: "Design",
    text: "You review clickable screens and flows early so the product feels intuitive.",
    output: "Clickable flows and UI system",
    image: "/images/editorial/project-atlas.jpg",
  },
  {
    title: "Build",
    text: "We build in weekly sprints with preview links so you test real progress.",
    output: "Working software previews every week",
    image: "/images/editorial/project-pulse.jpg",
  },
  {
    title: "Launch",
    text: "We test every key flow, launch carefully and give your team clear guides.",
    output: "Live product and handover guide",
    image: "/images/editorial/project-harbor.jpg",
  },
  {
    title: "Support",
    text: "We monitor uptime, improve performance and add features as your business grows.",
    output: "Uptime monitoring and roadmap updates",
    image: "/images/editorial/process-support.jpg",
  },
];

export function ProcessSection() {
  const listRef = React.useRef<HTMLOListElement>(null);
  const [active, setActive] = React.useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const driftFast = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // The stage crossing the middle of the screen drives the picture.
  React.useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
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
                      <motion.div
                        style={reduceMotion ? undefined : { y: index % 2 ? driftFast : drift }}
                        className={cn("absolute inset-x-0", reduceMotion ? "inset-y-0" : "-inset-y-[12%]")}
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
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <TracingBeam className="lg:col-span-5">
        <ol ref={listRef} className="grid gap-14 lg:gap-0 lg:border-t lg:border-border">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className={cn(
                "relative flex flex-col lg:border-b lg:border-border lg:py-9",
              )}
            >
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-secondary lg:hidden">
                {/* Neighbouring photos travel at different speeds, for depth. */}
                <ParallaxLayer offset={index % 2 ? 34 : 18} className="absolute inset-x-0 -inset-y-[14%]">
                  <Image
                    src={stage.image}
                    alt=""
                    fill
                    quality={95}
                    sizes="(max-width: 1023px) 100vw, 1px"
                    className="object-cover"
                  />
                </ParallaxLayer>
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
        </TracingBeam>
      </div>
    </Section>
  );
}
