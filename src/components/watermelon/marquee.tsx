/*
 * Marquee, adapted from Watermelon UI (https://ui.watermelon.sh), MIT License.
 * Copyright (c) 2025-present Watermelon Contributors.
 * Changes: repeated copies are hidden from assistive tech, the duration is a
 * prop, and the vertical mode is removed.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = React.ComponentPropsWithoutRef<"div"> & {
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  /** Seconds for one full pass. */
  duration?: number;
};

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  repeat = 2,
  duration = 60,
  style,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      style={{ "--duration": `${duration}s`, ...style } as React.CSSProperties}
      className={cn(
        "group/marquee flex gap-(--gap) overflow-hidden [--gap:2.5rem]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 || undefined}
          className={cn(
            "flex shrink-0 animate-marquee items-center justify-around gap-(--gap)",
            pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
