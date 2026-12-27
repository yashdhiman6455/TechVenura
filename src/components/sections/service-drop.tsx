"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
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
  );
}
