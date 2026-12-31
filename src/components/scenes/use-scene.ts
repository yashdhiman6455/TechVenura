"use client";

import * as React from "react";
import type { Stage } from "@/lib/scenes/stage";

/** Downloads and starts a 3D scene shortly before its canvas scrolls into view. */
export function useScene(load: (canvas: HTMLCanvasElement) => Promise<Stage | null>) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const stageRef = React.useRef<Stage | null>(null);
  const [ready, setReady] = React.useState(false);
  const start = React.useEffectEvent(load);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        start(canvas)
          .then((stage) => {
            if (cancelled) {
              stage?.dispose();
              return;
            }
            stageRef.current = stage;
            setReady(stage !== null);
          })
          .catch(() => {
            // Decorative: if the download fails, the page simply goes without it.
          });
      },
      { rootMargin: "400px" },
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  return { canvasRef, stageRef, ready };
}
