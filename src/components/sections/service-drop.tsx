"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
<<<<<<< Updated upstream
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropIcon } from "@/components/sections/drop-icon";
import { ServiceDropVisual } from "@/components/sections/service-drop-visual";
import {
  serviceDropOptions,
  type ServiceDropId,
} from "@/data/service-drop";

const desktopPlacement = [
  "md:col-start-1 md:row-start-1",
  "md:col-start-3 md:row-start-1",
  "md:col-start-1 md:row-start-2",
  "md:col-start-3 md:row-start-2",
];

export function ServiceDrop() {
  const [activeId, setActiveId] = React.useState<ServiceDropId>("website");
  const [rippleKey, setRippleKey] = React.useState(0);
  const dropRef = React.useRef<HTMLDivElement>(null);

  const tiltX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const shiftX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const shiftY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = dropRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / 320));
      const dy = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / 320));
      tiltY.set(dx * 7);
      tiltX.set(-dy * 7);
      shiftX.set(dx * 4);
      shiftY.set(dy * 4);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tiltX, tiltY, shiftX, shiftY]);

  const active = serviceDropOptions.find((item) => item.id === activeId) ?? serviceDropOptions[0];

  const select = (id: ServiceDropId) => {
    if (id === activeId) return;
    setActiveId(id);
    setRippleKey((value) => value + 1);
  };

  return (
    <div className="flex flex-col gap-5 md:grid md:grid-cols-[1fr_auto_1fr] md:grid-rows-2 md:items-center md:gap-3">
      <div
        ref={dropRef}
        aria-hidden="true"
        className="relative mx-auto aspect-square w-full max-w-[250px] shrink-0 md:col-start-2 md:row-start-1 md:row-span-2"
      >
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue/25 via-aqua/25 to-cyan/20 blur-2xl" />
        <div className="absolute inset-6 rounded-full border border-aqua/25" />
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, x: shiftX, y: shiftY, transformPerspective: 800 }}
          className="relative size-full"
        >
          <div className="tv-drop-float size-full">
            <ServiceDropVisual
              id={activeId}
              rippleKey={rippleKey}
              onTap={() => setRippleKey((value) => value + 1)}
            />
          </div>
        </motion.div>
      </div>

      <div
        role="group"
        aria-label="Choose the service you need"
        className="grid grid-cols-2 gap-2.5 md:contents"
      >
        {serviceDropOptions.map((option, index) => {
          const isActive = option.id === activeId;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(option.id)}
              className={`flex min-h-[64px] items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                desktopPlacement[index]
              } ${
                isActive
                  ? "border-aqua/70 bg-aqua/15 text-ocean shadow-[0_10px_30px_-14px_rgba(19,99,223,0.45)] dark:text-foam"
                  : "border-border/80 bg-card/70 text-foreground/80 backdrop-blur-md hover:border-aqua/40 hover:bg-card"
              }`}
            >
              <DropIcon
                id={option.id}
                className={`size-6 shrink-0 ${isActive ? "text-blue dark:text-aqua" : "text-muted-foreground"}`}
              />
              <span className="leading-snug">{option.label}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="rounded-3xl border border-aqua/25 bg-card/75 p-5 shadow-[0_20px_60px_-30px_rgba(6,40,61,0.5)] backdrop-blur-xl sm:p-6 md:col-span-3"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-blue uppercase dark:text-aqua">
              {active.eyebrow}
            </p>
            <h2 className="mt-1 min-h-14 font-heading text-lg font-bold tracking-tight sm:text-xl">
              {active.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{active.description}</p>
          </div>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {active.includes.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs font-medium sm:text-sm">
              <Check className="size-4 shrink-0 text-blue dark:text-aqua" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Button asChild size="lg">
            <Link href={active.href}>
              {active.ctaLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedArrow, EASE_FLUID } from "@/components/shared/motion-primitives";
import { DropIcon } from "@/components/sections/drop-icon";
import { serviceDropOptions, type ServiceDropId } from "@/data/service-drop";
import { cn } from "@/lib/utils";

const visuals: Record<ServiceDropId, { image: string; alt: string; serviceHref: string }> = {
  website: {
    image: "/images/editorial/project-atlas.jpg",
    alt: "Desktop monitors on a wooden desk in front of tall windows",
    serviceHref: "/services/web-development",
  },
  mobile: {
    image: "/images/editorial/project-pulse.jpg",
    alt: "Matte black smartphone resting on dark stone",
    serviceHref: "/services/mobile-apps",
  },
  automation: {
    image: "/images/editorial/studio-lounge.jpg",
    alt: "Meeting room with a long wooden table and black-framed windows",
    serviceHref: "/services/ai-and-automation",
  },
  cloud: {
    image: "/images/editorial/project-harbor.jpg",
    alt: "Modern glass office building lit up at dusk",
    serviceHref: "/services/cloud-and-devops",
  },
};

export function ServiceDrop() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  const active = serviceDropOptions[activeIndex];
  const visual = visuals[active.id];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const count = serviceDropOptions.length;
    const next = {
      ArrowDown: (activeIndex + 1) % count,
      ArrowRight: (activeIndex + 1) % count,
      ArrowUp: (activeIndex - 1 + count) % count,
      ArrowLeft: (activeIndex - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section aria-labelledby="scope-heading">
      <SectionHeading
        id="scope-heading"
        title="What do you need to build?"
        className="section-header-gap"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div
          role="tablist"
          aria-label="Choose the service you need"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex flex-col lg:col-span-5"
        >
          {serviceDropOptions.map((option, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={option.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`scope-tab-${option.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="scope-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className="group relative flex items-center gap-4 border-b border-border py-5 text-left first:border-t sm:py-6 lg:flex-1"
              >
                {isActive && (
                  <motion.span
                    layoutId="scope-active"
                    transition={{ type: "spring", stiffness: 320, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  />
                )}
                <DropIcon
                  id={option.id}
                  className={cn(
                    "size-6 shrink-0 transition-colors duration-300",
                    isActive ? "text-accent" : "text-muted-foreground",
                  )}
                />
                <span
                  className={cn(
                    "font-heading text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug font-semibold tracking-[-0.015em] transition-colors duration-300",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="scope-panel"
          role="tabpanel"
          aria-labelledby={`scope-tab-${active.id}`}
          className="lg:col-span-7"
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                initial={reduceMotion ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
                animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0.999 }}
                transition={{ duration: 0.8, ease: [0.7, 0, 0.16, 1] }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={reduceMotion ? false : { scale: 1.18 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: EASE_FLUID }}
                  className="relative size-full"
                >
                  <Image
                    src={visual.image}
                    alt={visual.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_FLUID }}
            className="mt-7 grid gap-6 md:grid-cols-[1.25fr_1fr] md:gap-10"
          >
            <div>
              <h3 className="heading-h3">{active.title}</h3>
              <p className="mt-3 text-muted-foreground">{active.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild>
                  <Link href={active.href} transitionTypes={["nav-forward"]}>
                    <span>{active.ctaLabel}</span>
                    <AnimatedArrow />
                  </Link>
                </Button>
                <Link
                  href={visual.serviceHref}
                  transitionTypes={["nav-forward"]}
                  className="inline-flex min-h-11 items-center font-semibold"
                >
                  <span className="editorial-underline">See {active.projectType}</span>
                </Link>
              </div>
            </div>
            <ul className="space-y-3 md:pt-1">
              {active.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-current-line" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Section>
>>>>>>> Stashed changes
  );
}
