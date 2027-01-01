"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * After Aceternity UI's "Tracing Beam": a rail beside the content fills with
 * the brand current as the reader moves down it, led by a glowing head.
 */
export function TracingBeam({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 260, damping: 42, restDelta: 0.0005 });
  const top = useTransform(fill, (value) => `${value * 100}%`);
  const headOpacity = useTransform(fill, [0, 0.02, 0.98, 1], [0, 1, 1, 0.6]);

  return (
    <div ref={ref} className={cn("relative pl-9 sm:pl-12", className)}>
      <div aria-hidden="true" className="absolute inset-y-0 left-[5px] w-px bg-border sm:left-[9px]">
        {!reduceMotion && (
          <>
            <motion.div
              style={{ scaleY: fill }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-(--strand-a) via-(--strand-b) to-(--strand-b) shadow-[0_0_12px_var(--strand-b)]"
            />
            <motion.span
              style={{ top, opacity: headOpacity }}
              className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-(--strand-b) bg-background shadow-[0_0_0_5px_color-mix(in_oklab,var(--strand-b)_18%,transparent),0_0_22px_var(--strand-b)]"
            />
          </>
        )}
      </div>
      {children}
    </div>
  );
}
