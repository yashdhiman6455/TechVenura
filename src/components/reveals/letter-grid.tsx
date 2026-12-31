"use client";

import * as React from "react";
import { useInView } from "motion/react";
import { useScene } from "@/components/scenes/use-scene";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FRAME = 45;

/**
 * A board of shuffling letters that settles on a word. The board then clears
 * and the word rises in its place, cut from satin metal.
 */
export function LetterGrid({ word, className }: { word: string; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const last = 8 + word.length * 3;
  const [step, setStep] = React.useState(0);
  const playing = React.useRef(false);

  const { canvasRef, ready } = useScene(async (canvas) => {
    const { mountWordmark } = await import("@/lib/scenes/wordmark");
    return mountWordmark(canvas, { word, play: () => playing.current });
  });

  React.useEffect(() => {
    if (!inView || reduceMotion || step >= last + 8) return;
    const timer = window.setTimeout(() => setStep(step + 1), FRAME);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, step, last]);

  const shown = reduceMotion ? last + 8 : step;
  // A short beat on the finished word before the metal arrives.
  const done = shown >= last + 8;

  React.useEffect(() => {
    playing.current = done;
  }, [done]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("relative select-none", className)}>
      <div className={cn("transition-opacity duration-500", done && "opacity-0")}>
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            style={{ gridTemplateColumns: `repeat(${word.length}, minmax(0, 1fr))` }}
            className="grid border-l border-border"
          >
            {[...word].map((letter, column) => {
              const real = row === 1 && shown >= 8 + column * 3;
              const shuffled = ALPHABET[(row * 11 + column * 7 + Math.min(shown, 8 + column * 3) * 5) % 26];
              return (
                <span
                  key={column}
                  className={cn(
                    "flex aspect-[8/5] sm:aspect-[2/1] items-center justify-center border-r border-b border-border text-[clamp(1.125rem,4.2vw,3.5rem)] leading-none font-semibold transition-colors duration-500",
                    row === 0 && "border-t",
                    real ? "text-foreground" : "text-foreground/15",
                  )}
                >
                  {real ? letter : shuffled}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 size-full"
      />
      {/* Without 3D graphics, the word is drawn flat. */}
      {!ready && done && (
        <p className="absolute inset-0 flex items-center justify-between bg-gradient-to-b from-[#F4F7FB] to-[#8492A8] bg-clip-text text-[clamp(1.75rem,8.4vw,7rem)] leading-none font-bold text-transparent">
          {[...word].map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </p>
      )}
    </div>
  );
}
