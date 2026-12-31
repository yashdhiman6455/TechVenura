"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** A thin line at the top of the screen that fills as the article is read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-(--strand-a) to-(--strand-b)"
    />
  );
}
