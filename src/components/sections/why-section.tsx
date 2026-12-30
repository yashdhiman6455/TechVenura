<<<<<<< Updated upstream
import { Check, Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
=======
"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
import { StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";

const statement =
  "Always know where your project stands. Work directly with the people building your product, with clear milestones and honest advice.";
>>>>>>> Stashed changes

const principles = [
  {
    icon: Droplets,
<<<<<<< Updated upstream
    title: "Flow over friction",
    text: "Smooth experiences and streamlined processes, without unnecessary complexity.",
  },
  {
    icon: Compass,
    title: "Clarity first",
    text: "Clear goals, transparent communication, and decisions you can understand.",
  },
  {
    icon: Layers,
    title: "Built to last",
    text: "Clean architecture and thoughtful details that make future changes straightforward.",
  },
  {
    icon: ShieldCheck,
    title: "Quality by default",
    text: "Accessibility, performance, and security considered from the very beginning.",
=======
    title: "Keep it simple",
    text: "We remove steps, screens and code that don't earn their place.",
  },
  {
    icon: Compass,
    title: "No surprises",
    text: "You see scope, progress and trade-offs before they become problems.",
  },
  {
    icon: Layers,
    title: "Built to grow",
    text: "Clean foundations make the next feature easier to add.",
  },
  {
    icon: ShieldCheck,
    title: "Quality from day one",
    text: "Speed, security and accessibility are part of the build.",
>>>>>>> Stashed changes
  },
];

function LitWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function WhySection() {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 82%", "end 48%"] });
  const words = statement.split(" ");

  return (
<<<<<<< Updated upstream
    <section className="relative overflow-hidden bg-card/60 py-20 sm:py-28" aria-labelledby="why-heading">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Why TechVenura"
            title="Depth in the craft. Calm in the collaboration."
            description="Water shapes itself to the terrain while staying strong at its core. We bring that same adaptability to every engagement."
          />
          <ul className="mt-8 space-y-3">
            {[
              "Senior, hands-on engineering",
              "Design and development under one roof",
              "No invented claims—just clear deliverables",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium text-foreground/90">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-gsap-reveal
                className="rounded-3xl border border-border/80 bg-background p-6 shadow-[0_14px_40px_-28px_rgba(6,40,61,0.35)]"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
=======
    <Section aria-labelledby="why-heading">
      <h2
        id="why-heading"
        ref={ref}
        aria-label={statement}
        className="max-w-[24em] font-heading text-[clamp(1.5rem,1.1rem+1.75vw,2.5rem)] leading-[1.25] font-semibold tracking-[-0.022em] [text-wrap:wrap]"
      >
        <span aria-hidden="true">
          {reduceMotion
            ? statement
            : words.map((word, index) => (
                <LitWord
                  key={index}
                  word={word}
                  range={[index / words.length, Math.min(1, (index + 2.5) / words.length)]}
                  progress={scrollYProgress}
                />
              ))}
        </span>
      </h2>

      <StaggerGroup className="mt-[clamp(3rem,5vw,5rem)] grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <StaggerItem key={item.title}>
              <Icon className="size-7 text-accent" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="heading-h3 mt-5">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
>>>>>>> Stashed changes
  );
}
