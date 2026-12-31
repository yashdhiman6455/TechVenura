"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import styles from "./heroes.module.css";

type TiltProps = {
  children: React.ReactNode;
  /** Resting angle, in degrees. */
  x?: number;
  y?: number;
  className?: string;
};

const spring = { stiffness: 60, damping: 18 };

/** Holds its children at an angle in 3D and leans gently towards the pointer. */
export function Tilt({ children, x = 0, y = 0, className }: TiltProps) {
  const reduceMotion = useReducedMotion();
  const targetX = useMotionValue(x);
  const targetY = useMotionValue(y);
  const rotateX = useSpring(targetX, spring);
  const rotateY = useSpring(targetY, spring);

  React.useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      targetX.set(x - (event.clientY / window.innerHeight - 0.5) * 7);
      targetY.set(y + (event.clientX / window.innerWidth - 0.5) * 9);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, targetX, targetY, x, y]);

  return (
    <div className={cn(styles.stage, className)}>
      <motion.div style={{ rotateX, rotateY }} className={cn(styles.plane, "relative size-full")}>
        {children}
      </motion.div>
    </div>
  );
}
