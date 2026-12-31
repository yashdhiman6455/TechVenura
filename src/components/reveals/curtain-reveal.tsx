"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const CLOSE = [0.7, 0, 0.16, 1] as const;

/**
 * Two panels draw apart, like stage curtains, when the picture scrolls into
 * view. The picture then drifts inside its frame, as if seen through a window.
 */
export function CurtainReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      initial="shut"
      whileInView="open"
      viewport={{ once: true, amount: 0.35 }}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div
        variants={{ shut: { scale: 1.18 }, open: { scale: 1 } }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative size-full motion-reduce:transform-none!"
      >
        <motion.div
          style={reduceMotion ? undefined : { y }}
          className={cn("absolute inset-x-0", reduceMotion ? "inset-y-0" : "-inset-y-[8%]")}
        >
          {children}
        </motion.div>
      </motion.div>
      {(["left", "right"] as const).map((side) => (
        <motion.span
          key={side}
          aria-hidden="true"
          variants={{ shut: { scaleX: 1 }, open: { scaleX: 0 } }}
          transition={{ duration: 1.1, ease: CLOSE }}
          className={cn(
            "curtain absolute inset-y-0 w-[50.5%] motion-reduce:hidden",
            side === "left" ? "left-0 origin-left" : "right-0 origin-right",
          )}
        />
      ))}
    </motion.div>
  );
}
