"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import {
  ScrollTrigger,
  ensureGsapRegistered,
  prefersReducedMotion,
  useGSAP,
  gsap,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RotatingSealProps {
  text?: string;
  href?: string;
  ariaLabel?: string;
  tone?: "dark" | "light" | "auto";
  size?: "sm" | "md" | "lg";
  durationSeconds?: number;
  className?: string;
}

const sizeMap = {
  sm: { box: "size-20", core: "size-9", icon: "size-3.5" },
  md: { box: "size-24", core: "size-11", icon: "size-4" },
  lg: { box: "size-28", core: "size-12", icon: "size-4.5" },
} as const;

export function RotatingSeal({
  text = "TECHVENURA • ENGINEERED IN MOTION • ",
  href = "/contact",
  ariaLabel = "Explore TechVenura services and start a project",
  tone = "dark",
  size = "md",
  durationSeconds = 18,
  className,
}: RotatingSealProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const textRingRef = React.useRef<SVGSVGElement>(null);
  const innerRingRef = React.useRef<HTMLSpanElement>(null);
  const spinTweenRef = React.useRef<gsap.core.Tween | null>(null);
  const rawId = React.useId().replace(/:/g, "");
  const pathId = `rotating-seal-path-${rawId}`;
  const dims = sizeMap[size];

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion()) return;
      const ring = textRingRef.current;
      const inner = innerRingRef.current;
      if (!ring) return;

      const tween = gsap.to(ring, {
        rotation: 360,
        duration: durationSeconds,
        repeat: -1,
        ease: "none",
      });
      spinTweenRef.current = tween;

      if (inner) {
        gsap.to(inner, {
          rotation: -360,
          duration: Math.max(12, Math.round(durationSeconds * 1.4)),
          repeat: -1,
          ease: "none",
        });
      }

      const velocityTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const boost = Math.min(3.5, 1 + Math.abs(self.getVelocity()) / 900);
          tween.timeScale(boost);
          gsap.to(tween, {
            timeScale: 1,
            duration: 0.7,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });

      return () => {
        velocityTrigger.kill();
        spinTweenRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [durationSeconds] },
  );

  const handleMouseEnter = () => {
    if (spinTweenRef.current && !prefersReducedMotion()) {
      gsap.to(spinTweenRef.current, {
        timeScale: 2.4,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleMouseLeave = () => {
    if (spinTweenRef.current && !prefersReducedMotion()) {
      gsap.to(spinTweenRef.current, {
        timeScale: 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const isDarkSurface = tone === "dark";
  const isAutoSurface = tone === "auto";

  const content = (
    <div
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative inline-flex cursor-pointer select-none items-center justify-center rounded-full transition-transform duration-300 hover:scale-105",
        dims.box,
        className,
      )}
    >
      {/* Counter-rotating precision dashed orbit */}
      <span
        ref={innerRingRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-2.5 rounded-full border border-dashed transition-colors duration-300 will-change-transform",
          isDarkSurface
            ? "border-[#38BDF8]/45 group-hover:border-[#2DD4BF]/85"
            : isAutoSurface
              ? "border-foreground/25 group-hover:border-accent/75"
              : "border-[#1D4ED8]/35 group-hover:border-[#1D4ED8]/70",
        )}
      />

      {/* Circular rotating typography ring */}
      <svg
        ref={textRingRef}
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="pointer-events-none size-full overflow-visible will-change-transform"
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          textLength="268"
          lengthAdjust="spacing"
          className={cn(
            "fill-current font-sans text-xs font-bold tracking-[0.18em] uppercase transition-colors duration-300",
            isDarkSurface
              ? "text-[var(--dark-surface-ink)] group-hover:text-[var(--dark-surface-accent)]"
              : isAutoSurface
                ? "text-foreground/85 group-hover:text-accent"
                : "text-foreground group-hover:text-accent",
          )}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Stationary tactile center button medallion */}
      <span
        className={cn(
          "absolute flex items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45",
          dims.core,
          isDarkSurface
            ? "border-white/30 bg-[#0A1324] text-[#F8FAFC] shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)] group-hover:border-[#38BDF8] group-hover:text-[#5EEAD4]"
            : isAutoSurface
              ? "border-border bg-card text-foreground shadow-sm group-hover:border-accent group-hover:text-accent"
              : "border-border bg-card text-foreground shadow-sm group-hover:border-accent group-hover:text-accent",
        )}
      >
        <ArrowDownRight className={dims.icon} aria-hidden="true" />
      </span>
    </div>
  );

  if (href.startsWith("#")) {
    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        aria-label={ariaLabel}
        className="inline-flex cursor-pointer rounded-full focus-visible:outline-none"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      transitionTypes={["nav-forward"]}
      aria-label={ariaLabel}
      className="inline-flex cursor-pointer rounded-full focus-visible:outline-none"
    >
      {content}
    </Link>
  );
}
