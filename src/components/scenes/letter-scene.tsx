"use client";

import { Caveat } from "next/font/google";
import { useScene } from "@/components/scenes/use-scene";
import { cn } from "@/lib/utils";

const hand = Caveat({ subsets: ["latin"], weight: "600", preload: false });

/** An envelope opens and a pen writes a project idea on the letter inside. */
export function LetterScene({ className }: { className?: string }) {
  const { canvasRef, ready } = useScene(async (canvas) => {
    const { mountLetter } = await import("@/lib/scenes/letter");
    return mountLetter(canvas, { font: hand.style.fontFamily });
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none block transition-opacity duration-700",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
