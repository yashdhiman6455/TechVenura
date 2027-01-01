"use client";

import * as React from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * A Skiper UI style section transition: the section arrives as an inset card
 * with rounded top corners and opens to the full width as it takes the screen.
 * Only clip-path changes, so nothing reflows and sticky children keep working.
 */
export function ExpandOnScroll({
  children,
  under = "bg-background",
  className,
}: {
  children: React.ReactNode;
  /** Background of the section above, seen in the margins while it opens. */
  under?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 12%"] });
  const side = useTransform(scrollYProgress, [0, 1], [4.5, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const clipPath = useMotionTemplate`inset(0% ${side}% 0% ${side}% round ${radius}px ${radius}px 0px 0px)`;

  return (
    <div className={cn(under, className)}>
      <motion.div ref={ref} style={reduceMotion ? undefined : { clipPath }}>
        {children}
      </motion.div>
    </div>
  );
}
