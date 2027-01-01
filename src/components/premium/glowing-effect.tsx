"use client";

import * as React from "react";
import { animate } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/*
 * After Aceternity UI's "Glowing Effect": a short arc of the brand current runs
 * around a card's edge and points at the cursor, lighting up as it comes near.
 * One pointer listener serves every card on the page.
 */

type Edge = { el: HTMLElement; angle: number; stop?: () => void; proximity: number };

const edges = new Set<Edge>();
let pointer: { x: number; y: number } | null = null;
let frame = 0;

function update() {
  frame = 0;
  if (!pointer) return;
  for (const edge of edges) {
    const box = edge.el.getBoundingClientRect();
    const near =
      pointer.x > box.left - edge.proximity &&
      pointer.x < box.right + edge.proximity &&
      pointer.y > box.top - edge.proximity &&
      pointer.y < box.bottom + edge.proximity;
    edge.el.style.setProperty("--glow-on", near ? "1" : "0");
    if (!near) continue;

    const target =
      (Math.atan2(pointer.y - (box.top + box.height / 2), pointer.x - (box.left + box.width / 2)) * 180) /
        Math.PI +
      90;
    // Turn the short way round.
    const delta = ((((target - edge.angle) % 360) + 540) % 360) - 180;
    edge.stop?.();
    edge.stop = animate(edge.angle, edge.angle + delta, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        edge.angle = value;
        edge.el.style.setProperty("--glow-angle", `${value}deg`);
      },
    }).stop;
  }
}

function onPointerMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  pointer = { x: event.clientX, y: event.clientY };
  if (!frame) frame = requestAnimationFrame(update);
}

function onScroll() {
  if (pointer && !frame) frame = requestAnimationFrame(update);
}

function register(edge: Edge) {
  if (edges.size === 0) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  edges.add(edge);
  return () => {
    edge.stop?.();
    edges.delete(edge);
    if (edges.size === 0) {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    }
  };
}

/** Place inside a positioned, rounded element. It takes the parent's radius. */
export function GlowingEffect({
  proximity = 64,
  spread = 38,
  width = 1.5,
  className,
}: {
  /** How far outside the card, in px, the cursor already wakes the glow. */
  proximity?: number;
  /** Half the arc, in degrees. */
  spread?: number;
  /** Edge thickness in px. */
  width?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    return register({ el, angle: 0, proximity });
  }, [proximity, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{ "--glow-spread": `${spread}deg`, "--glow-width": `${width}px` } as React.CSSProperties}
      className={cn("glow-edge", className)}
    />
  );
}
