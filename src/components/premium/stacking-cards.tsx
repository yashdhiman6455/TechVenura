"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * Stacking cards: every card pins a little lower than the one before it, so
 * each new card slides over the last while the cards beneath shrink back and
 * dim. All cards share one parent, so they stay pinned until the stack ends.
 */

function Card({
  index,
  count,
  progress,
  still,
  children,
  className,
}: {
  index: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const start = index / count;
  const depth = count - 1 - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.045]);
  const shade = useTransform(progress, [start, 1], [0, depth * 0.09]);

  return (
    <div
      className="sticky"
      style={{
        top: `calc(var(--stack-top) + ${index} * var(--stack-step))`,
        marginBottom: index === count - 1 ? 0 : "var(--stack-gap)",
      }}
    >
      <motion.div
        style={still ? undefined : { scale }}
        className={cn("relative origin-top", className)}
      >
        {children}
        {!still && (
          <motion.span
            aria-hidden="true"
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-black"
          />
        )}
      </motion.div>
    </div>
  );
}

export function StackingCards({
  items,
  cardClassName,
  className,
}: {
  items: React.ReactNode[];
  cardClassName?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 20%", "end end"] });

  return (
    <div
      ref={ref}
      className={cn(
        "relative [--stack-gap:32svh] [--stack-step:1.5rem] [--stack-top:6.5rem] lg:[--stack-top:8rem]",
        className,
      )}
    >
      {items.map((item, index) => (
        <Card
          key={index}
          index={index}
          count={items.length}
          progress={scrollYProgress}
          still={still}
          className={cardClassName}
        >
          {item}
        </Card>
      ))}
    </div>
  );
}
