"use client";

import * as React from "react";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function CurrentConduit({
  height = 48,
  className,
}: {
  height?: 24 | 32 | 48 | 64;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const pathRef = React.useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const wrap = ref.current;
      const path = pathRef.current;
      if (!wrap || !path) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: MOTION.duration.section,
          ease: MOTION.ease.fluid,
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none flex justify-center", className)}
    >
      <svg
        viewBox={`0 0 2 ${height}`}
        width={2}
        height={height}
        fill="none"
        className="overflow-visible"
      >
        <path
          d={`M1 0 V${height}`}
          stroke="var(--current-line)"
          strokeOpacity={0.22}
          strokeWidth={1.5}
        />
        <path
          ref={pathRef}
          d={`M1 0 V${height}`}
          stroke="var(--current-line)"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
