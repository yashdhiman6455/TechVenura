"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { gsap, MOTION, ScrollTrigger, ensureGsapRegistered, useGSAP } from "@/lib/motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const line = lineRef.current;
      const content = contentRef.current;
      if (!content) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (line) gsap.set(line, { opacity: 0 });
        gsap.set(content, { clearProps: "transform,opacity" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        });

        if (line) {
          gsap.set(line, {
            scaleX: 0,
            opacity: 1,
            transformOrigin: "left center",
          });
          tl.to(
            line,
            {
              scaleX: 1,
              duration: 0.34,
              ease: MOTION.ease.fluid,
            },
            0,
          ).to(
            line,
            {
              scaleX: 0,
              opacity: 0,
              transformOrigin: "right center",
              duration: 0.22,
              ease: MOTION.ease.fluid,
            },
            0.34,
          );
        }

        tl.fromTo(
          content,
          { opacity: 0.92, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION.duration.transition,
            ease: MOTION.ease.fluid,
            clearProps: "transform,opacity",
          },
          0.04,
        );
      });
    },
    { scope: rootRef, dependencies: [pathname] },
  );

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={lineRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-[var(--current-line)] opacity-0 will-change-transform motion-reduce:hidden"
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
