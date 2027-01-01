"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/*
 * Zoom-through title: a huge word, filled with a photograph, pins to the
 * screen and grows until the camera flies into one of its letters. The screen
 * ends in the night colour, so the dark section after it takes over seamlessly.
 */
export function ZoomThrough({
  before,
  stem,
  after,
  caption,
  image,
}: {
  /** Text before the letter the camera flies into. */
  before: string;
  /** A letter with a thick upright stroke, such as l, I or t. */
  stem: string;
  after: string;
  caption: string;
  image: string;
}) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const wordRef = React.useRef<HTMLHeadingElement>(null);
  const stemRef = React.useRef<HTMLSpanElement>(null);
  const [origin, setOrigin] = React.useState("50% 50%");
  const still = useReducedMotion();

  // Aim at the middle of the letter's stroke, wherever the font puts it.
  React.useLayoutEffect(() => {
    const word = wordRef.current;
    const letter = stemRef.current;
    if (!word || !letter) return;
    // Offsets ignore transforms, so this stays right while the word is scaled.
    const measure = () => {
      const x = letter.offsetLeft + letter.offsetWidth / 2;
      const y = letter.offsetTop + letter.offsetHeight * 0.55;
      setOrigin(`${x}px ${y}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(word);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  // Exponential, so the flight speeds up the way a camera push does.
  const scale = useTransform(scrollYProgress, (value) => {
    const t = Math.min(1, Math.max(0, (value - 0.08) / 0.72));
    return Math.pow(140, t * t);
  });
  const captionOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const captionY = useTransform(scrollYProgress, [0, 0.18], [0, -40]);
  const night = useTransform(scrollYProgress, [0.6, 0.82], [0, 1]);

  const title = (
    <h2
      ref={wordRef}
      aria-label={`${before}${stem}${after}`}
      style={{ backgroundImage: `url(${image})` }}
      className="zoom-word"
    >
      <span aria-hidden="true">
        {before}
        <span ref={stemRef}>{stem}</span>
        {after}
      </span>
    </h2>
  );

  if (still) {
    return (
      <section className="bg-muted section-padding">
        <div className="container-page text-center">
          <p className="text-lead text-muted-foreground">{caption}</p>
          {title}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[260svh] bg-muted">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden">
        <motion.p
          style={{ opacity: captionOpacity, y: captionY }}
          className="text-lead relative z-10 text-muted-foreground"
        >
          {caption}
        </motion.p>
        <motion.div style={{ scale, transformOrigin: origin }} className="will-change-transform">
          {title}
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{ opacity: night }}
          className="absolute inset-0 bg-[#050C18]"
        />
      </div>
    </section>
  );
}
