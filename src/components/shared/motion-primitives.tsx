"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { GlowingEffect } from "@/components/premium/glowing-effect";
import {
  gsap,
  MOTION,
  SplitText,
  ensureGsapRegistered,
  useGSAP,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export const EASE_FLUID = [0.22, 1, 0.36, 1] as const;
export const EASE_EXPO = [0.22, 1, 0.36, 1] as const;
export const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 27, mass: 0.8 } as const;
export const SPRING_FLUID = { duration: 0.35, ease: EASE_FLUID } as const;

export function AnimatedArrow({ className = "size-4" }: { className?: string }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <ArrowUpRight
        className={cn(
          "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[120%] group-hover:-translate-y-[120%]",
          className,
        )}
      />
      <ArrowUpRight
        className={cn(
          "absolute inset-0 -translate-x-[120%] translate-y-[120%] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0",
          className,
        )}
      />
    </span>
  );
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 20,
  once = true,
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { opacity: 0, x, y },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: MOTION.duration.section,
            delay,
            ease: MOTION.ease.fluid,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once,
            },
          },
        );
      });
    },
    { scope: ref, dependencies: [delay, x, y, once] },
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}

export function StaggerGroup({
  children,
  className,
  stagger = MOTION.stagger.item,
  delayChildren = 0.04,
  inView = true,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  inView?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el) return;

      const items = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION.duration.section,
            delay: delayChildren,
            stagger,
            ease: MOTION.ease.fluid,
            clearProps: "transform",
            ...(inView
              ? {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                    once: true,
                  },
                }
              : {}),
          },
        );
      });
    },
    { scope: ref, dependencies: [stagger, delayChildren, inView] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-stagger-item className={className}>
      {children}
    </div>
  );
}

type KineticTextProps = {
  id?: string;
  text: string;
  highlight?: string;
  highlightClassName?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "mount" | "inView";
  delay?: number;
};

export function KineticText({
  id,
  text,
  highlight,
  highlightClassName = "text-accent",
  className,
  as: Tag = "h1",
  mode = "mount",
  delay = 0,
}: KineticTextProps) {
  const ref = React.useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const words = React.useMemo(() => text.split(" "), [text]);

  const highlightRange = React.useMemo(() => {
    if (!highlight) return null;
    const hWords = highlight.split(" ");
    for (let i = 0; i <= words.length - hWords.length; i++) {
      if (hWords.every((hw, j) => words[i + j] === hw)) {
        return [i, i + hWords.length - 1] as const;
      }
    }
    return null;
  }, [words, highlight]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el) return;

      const targets = el.querySelectorAll<HTMLElement>("[data-kinetic-word]");
      if (!targets.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          targets,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION.duration.section,
            delay,
            stagger: MOTION.stagger.word,
            ease: MOTION.ease.fluid,
            clearProps: "transform",
            ...(mode === "inView"
              ? {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 92%",
                    once: true,
                  },
                }
              : {}),
          },
        );
      });
    },
    { scope: ref, dependencies: [text, mode, delay] },
  );

  return (
    <Tag id={id} ref={ref} aria-label={text} className={className}>
      {words.map((word, index) => {
        const isHighlighted = highlightRange
          ? index >= highlightRange[0] && index <= highlightRange[1]
          : false;
        return (
          <React.Fragment key={`${word}-${index}`}>
            <span
              aria-hidden="true"
              className="inline-block overflow-hidden align-baseline pb-[0.18em] -mb-[0.18em]"
            >
              <span
                data-kinetic-word
                className={cn(
                  "inline-block will-change-transform",
                  isHighlighted && highlightClassName,
                )}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

export const SplitLineReveal = React.memo(function SplitLineReveal({
  text,
  as: Tag = "p",
  mode = "scroll",
  delay = 0,
  className,
}: {
  text: string;
  as?: "p" | "div" | "span";
  mode?: "mount" | "scroll";
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLParagraphElement & HTMLDivElement & HTMLSpanElement>(null);
  const hasAnimatedRef = React.useRef(false);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            if (hasAnimatedRef.current) {
              gsap.set(self.lines, { yPercent: 0, opacity: 1 });
              return;
            }
            return gsap.from(self.lines, {
              yPercent: 100,
              opacity: 0,
              duration: MOTION.duration.section,
              delay,
              stagger: MOTION.stagger.line,
              ease: MOTION.ease.fluid,
              onComplete: () => {
                hasAnimatedRef.current = true;
              },
              ...(mode === "scroll"
                ? {
                    scrollTrigger: {
                      trigger: el,
                      start: "top 92%",
                      once: true,
                    },
                  }
                : {}),
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref, dependencies: [text, mode, delay] },
  );

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
});

export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  parallax?: boolean;
}) {
  const outerRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          outer,
          { clipPath: "inset(8% 0% 8% 0% round 0.75rem)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
            opacity: 1,
            duration: MOTION.duration.imageReveal,
            delay,
            ease: MOTION.ease.fluid,
            scrollTrigger: {
              trigger: outer,
              start: "top 90%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          inner,
          { scale: 1.08 },
          {
            scale: 1,
            duration: MOTION.duration.imageReveal,
            delay,
            ease: MOTION.ease.fluid,
            clearProps: "transform",
            scrollTrigger: {
              trigger: outer,
              start: "top 90%",
              once: true,
            },
          },
        );
      });
    },
    { scope: outerRef, dependencies: [delay] },
  );

  return (
    <div ref={outerRef} className={cn("relative overflow-hidden", className)}>
      <div ref={innerRef} className="relative size-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
};

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(29, 78, 216, 0.08)",
}: SpotlightCardProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotOpacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    spotOpacity.set(1);
  };

  const onPointerLeave = () => {
    spotOpacity.set(0);
  };

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={SPRING_SNAPPY}
      className={cn(
        "group relative rounded-2xl border border-border bg-card text-card-foreground transition-[border-color,box-shadow] duration-200 hover:border-accent/45 hover:shadow-[0_20px_50px_-28px_rgba(6,10,20,0.22)]",
        className,
      )}
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background, opacity: spotOpacity }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute -inset-px rounded-[inherit]"
        />
      )}
      <GlowingEffect />
      {children}
    </motion.div>
  );
}

export type MarqueeItem =
  | string
  | {
      label: string;
      icon?: React.ReactNode;
    };

export function ScrollVelocityMarquee({
  items,
  baseVelocity = -30,
  className,
}: {
  items: readonly MarqueeItem[];
  baseVelocity?: number;
  className?: string;
}) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const tickerRef = React.useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const duration = Math.max(16, Math.abs((items.length * 70) / baseVelocity));
        const tl = gsap.fromTo(
          track,
          { xPercent: baseVelocity < 0 ? 0 : -50 },
          {
            xPercent: baseVelocity < 0 ? -50 : 0,
            duration,
            ease: "none",
            repeat: -1,
            paused: true,
          },
        );
        tickerRef.current = tl;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) {
              tl.play();
            } else {
              tl.pause();
            }
          },
          { threshold: 0.01 },
        );
        observer.observe(wrapper);

        return () => {
          observer.disconnect();
          tl.kill();
          tickerRef.current = null;
        };
      });
    },
    { scope: wrapperRef, dependencies: [baseVelocity, items.length] },
  );

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => {
        if (tickerRef.current) gsap.to(tickerRef.current, { timeScale: 0.35, duration: 0.25 });
      }}
      onMouseLeave={() => {
        if (tickerRef.current) gsap.to(tickerRef.current, { timeScale: 1, duration: 0.25 });
      }}
      className={cn(
        "relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-4 py-1 will-change-transform"
      >
        {[...items, ...items].map((item, idx) => {
          const label = typeof item === "string" ? item : item.label;
          const icon = typeof item === "string" ? undefined : item.icon;
          return (
            <div
              key={`${label}-${idx}`}
              className="group flex items-center gap-2 rounded-full border border-border bg-background/90 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-foreground transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/55"
            >
              {icon ? (
                <span
                  className="flex size-4 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                >
                  {icon}
                </span>
              ) : (
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              )}
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Uniform, flat compatibility wrappers retained until Steps 3 & 4 refactor inner pages */
export function ScrollParallax({
  children,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  xOffset?: number;
  className?: string;
}) {
  return <div className={cn("relative", className)}>{children}</div>;
}

export function ScrollStageBand({
  children,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  delay?: number;
  className?: string;
}) {
  return <Reveal className={className}>{children}</Reveal>;
}

export function ScrollScene({
  children,
  className,
}: {
  children: React.ReactNode;
  from?: "left" | "right" | "bottom" | "top" | "center";
  distance?: number;
  yOffset?: number;
  fade?: boolean;
  className?: string;
}) {
  return <Reveal className={className}>{children}</Reveal>;
}

export function ScrollOrbitalRings({
  className,
}: {
  tone?: "cobalt" | "emerald" | "violet";
  size?: "md" | "lg";
  position?: "left" | "right" | "center";
  className?: string;
}) {
  return <div aria-hidden="true" className={cn("hidden", className)} />;
}

export function ScrollGlowBackdrop({
  className,
}: {
  variant?: "cobalt" | "emerald" | "violet";
  className?: string;
}) {
  return <div aria-hidden="true" className={cn("hidden", className)} />;
}

export function ScrollApertureReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <Reveal className={className}>{children}</Reveal>;
}

/** Cards in a row arrive one after another. */
export function ScrollCascadeDeck({
  children,
  column = 0,
  className,
}: {
  children: React.ReactNode;
  column?: number;
  className?: string;
}) {
  return (
    <Reveal delay={column * 0.09} y={36} className={className}>
      {children}
    </Reveal>
  );
}

export function ScrollCurtainGate({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <Reveal className={className}>{children}</Reveal>;
}
