"use client";

import * as React from "react";
import { KineticText, Reveal, SplitLineReveal } from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  italicPhrase?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  italicPhrase,
  description,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lineInnerRef = React.useRef<HTMLDivElement>(null);
  const isLight = tone === "light";

  useGSAP(
    () => {
      ensureGsapRegistered();
      const container = containerRef.current;
      const line = lineInnerRef.current;
      if (!container || !line) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: MOTION.duration.section,
            ease: MOTION.ease.fluid,
            scrollTrigger: {
              trigger: container,
              start: "top 92%",
              once: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}
    >
      <Reveal y={8}>
        <div
          className={cn(
            "inline-flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          <p
            className={cn(
              "text-xs font-bold tracking-[0.16em] uppercase",
              isLight ? "text-[#60A5FA]" : "text-accent",
            )}
          >
            {eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="h-[1.5px] w-12 overflow-hidden bg-[var(--current-line)]/25"
          >
            <span
              ref={lineInnerRef}
              className={cn(
                "block size-full origin-left bg-[var(--current-line)]",
                align === "center" && "origin-center",
              )}
            />
          </span>
        </div>
      </Reveal>

      <KineticText
        as="h2"
        mode="inView"
        text={title}
        highlight={italicPhrase}
        highlightClassName={
          isLight
            ? "bg-gradient-to-r from-[#F8FAFC] to-[#60A5FA] bg-clip-text text-transparent"
            : "gradient-text"
        }
        className={cn(
          "mt-3 heading-h2 text-balance",
          isLight ? "text-[#F8FAFC]" : "text-foreground",
        )}
      />

      {description && (
        <SplitLineReveal
          as="p"
          mode="scroll"
          delay={0.08}
          text={description}
          className={cn(
            "mt-4 max-w-2xl text-base leading-[1.6]",
            align === "center" && "mx-auto",
            isLight ? "text-[#CBD5E1]" : "text-muted-foreground",
          )}
        />
      )}
    </div>
  );
}
