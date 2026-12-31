"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const values = [
  { title: "Simplicity", text: "We remove extra steps and clutter so software stays easy to use.", image: "project-pulse" },
  { title: "Honesty", text: "Clear estimates, regular updates and straight answers at every milestone.", image: "project-atlas" },
  { title: "Longevity", text: "Clean codebases structured so future updates stay fast and affordable.", image: "project-harbor" },
  { title: "Accountability", text: "Security, accessibility and speed checked thoroughly before every release.", image: "process-support" },
];

type Value = (typeof values)[number];

function Card({ value, index, progress }: { value: Value; index: number; progress: MotionValue<number> }) {
  const reduceMotion = useReducedMotion();
  // Steps back a little for every card that lands on top of it.
  const behind = values.length - 1 - index;
  const scale = useTransform(progress, [index / values.length, 1], [1, 1 - behind * 0.035]);
  const y = useTransform(progress, [index / values.length, (index + 1) / values.length], ["0%", "8%"]);

  return (
    <li
      className="[@media(min-height:36rem)]:sticky"
      style={{ top: `calc(5.75rem + ${index * 0.875}rem)` }}
    >
      <motion.article
        style={reduceMotion ? undefined : { scale }}
        className="grid origin-top overflow-hidden rounded-3xl border border-border bg-card shadow-[0_-18px_50px_-30px_rgb(6_10_20/0.35)] md:min-h-[min(25rem,62svh)] md:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
          <h3 className="heading-h2">{value.title}</h3>
          <p className="max-w-md text-lead text-muted-foreground">{value.text}</p>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden bg-muted md:aspect-auto">
          <motion.div style={reduceMotion ? undefined : { y }} className="absolute inset-x-0 -top-[10%] bottom-0">
            <Image
              src={`/images/editorial/${value.image}.jpg`}
              alt=""
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </motion.article>
    </li>
  );
}

/** Our values as a deck: each card slides over the one before it. */
export function ValueStack() {
  const ref = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 96px", "end end"] });

  return (
    <ol ref={ref} className="mt-8 grid gap-[12svh] lg:mt-10">
      {values.map((value, index) => (
        <Card key={value.title} value={value} index={index} progress={scrollYProgress} />
      ))}
    </ol>
  );
}
