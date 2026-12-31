"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
import { StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";

const statement =
  "Always know where your project stands. Work directly with the people building your product, with clear milestones and honest advice.";

const principles = [
  {
    icon: Droplets,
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
              <span className="clay flex size-14 items-center justify-center text-accent">
                <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="heading-h3 mt-5">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
