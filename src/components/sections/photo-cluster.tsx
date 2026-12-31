"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Back to front. Nearer photographs move further with the pointer. */
const photos = [
  { src: "process-support", box: "top-0 right-0 w-[78%] aspect-[16/10]", sizes: "(min-width: 1024px) 34vw, 75vw", depth: 8, delay: 150 },
  { src: "studio-lounge", box: "right-[4%] bottom-0 w-[48%] aspect-[16/10]", sizes: "(min-width: 1024px) 20vw, 45vw", depth: 18, delay: 330 },
  { src: "project-pulse", box: "bottom-[5%] left-0 w-[36%] aspect-[4/5]", sizes: "(min-width: 1024px) 30vw, 65vw", depth: 28, delay: 480 },
];

type Photo = (typeof photos)[number];

function Frame({ photo, x, y, first }: { photo: Photo; x: MotionValue<number>; y: MotionValue<number>; first: boolean }) {
  const moveX = useTransform(x, (value) => value * photo.depth);
  const moveY = useTransform(y, (value) => value * photo.depth);
  return (
    <motion.div style={{ x: moveX, y: moveY }} className={cn("absolute", photo.box)}>
      {/* The edge matches the page, so overlapping photographs stay apart. */}
      <div
        className={cn(
          "unveil absolute inset-0 overflow-hidden rounded-2xl bg-muted",
          !first && "border-[6px] border-muted",
        )}
        style={{ "--d": `${photo.delay}ms` } as React.CSSProperties}
      >
        <Image
          src={`/images/editorial/${photo.src}.jpg`}
          alt=""
          fill
          preload={first}
          sizes={photo.sizes}
          className={cn("object-cover", first ? "rounded-2xl" : "rounded-[0.625rem]")}
        />
      </div>
    </motion.div>
  );
}

/** Three overlapping photographs with a little depth between them. */
export function PhotoCluster({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 60, damping: 18 });

  React.useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      pointerX.set(0.5 - event.clientX / window.innerWidth);
      pointerY.set(0.5 - event.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, pointerX, pointerY]);

  return (
    <div aria-hidden="true" className={cn("relative mx-auto aspect-[7/5] w-full max-w-xl", className)}>
      {photos.map((photo, index) => (
        <Frame key={photo.src} photo={photo} x={x} y={y} first={index === 0} />
      ))}
    </div>
  );
}
