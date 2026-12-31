"use client";

import * as React from "react";
import { useScene } from "@/components/scenes/use-scene";
import { cn } from "@/lib/utils";

export function DeviceScene({ active, className }: { active: number; className?: string }) {
  const activeRef = React.useRef(active);
  const { canvasRef, stageRef, ready } = useScene(async (canvas) => {
    const { mountDevice } = await import("@/lib/scenes/device");
    return mountDevice(canvas, { active: () => activeRef.current });
  });

  React.useEffect(() => {
    activeRef.current = active;
    stageRef.current?.refresh();
  }, [active, stageRef]);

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
