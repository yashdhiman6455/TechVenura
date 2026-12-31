"use client";

import { useScene } from "@/components/scenes/use-scene";
import { cn } from "@/lib/utils";

export function DropletScene({
  melt,
  className,
}: {
  /** 0 is a full droplet, 1 has dissolved into the current. */
  melt?: { get: () => number };
  className?: string;
}) {
  const { canvasRef, ready } = useScene(async (canvas) => {
    const { mountDroplet } = await import("@/lib/scenes/droplet");
    return mountDroplet(canvas, { melt: () => melt?.get() ?? 0 });
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none block transition-opacity duration-1000",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
