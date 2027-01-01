"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * Text fill: a paragraph starts faint and fills with ink as it is read, line
 * after line, led by a short teal edge. One inline background runs through
 * every line, so a single scrubbed value drives the whole sweep.
 */
export function ScrollTextFill({
  children,
  as: Tag = "p",
  id,
  className,
}: {
  children: string;
  as?: "p" | "h2" | "h3";
  id?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const position = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <Tag ref={ref as never} id={id} className={className}>
      {still ? (
        children
      ) : (
        <motion.span style={{ backgroundPositionX: position }} className={cn("text-fill")}>
          {children}
        </motion.span>
      )}
    </Tag>
  );
}
