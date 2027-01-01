import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * After Skiper UI's text roll: on hover or keyboard focus of the surrounding
 * link or button, each letter rolls up and a fresh copy rolls in below it, one
 * after another. Pure CSS, so it costs nothing until it is used.
 */
export function TextRoll({ children, className }: { children: string; className?: string }) {
  const letters = Array.from(children);
  const row = (copy: number) =>
    letters.map((letter, index) => (
      <span key={`${copy}-${index}`} style={{ "--i": index } as React.CSSProperties}>
        {letter === " " ? "\u00A0" : letter}
      </span>
    ));

  return (
    <span className={cn("text-roll", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="text-roll-row">{row(0)}</span>
      <span aria-hidden="true" className="text-roll-row text-roll-next">{row(1)}</span>
    </span>
  );
}
