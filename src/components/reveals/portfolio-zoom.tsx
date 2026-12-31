"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { AnimatedArrow } from "@/components/shared/motion-primitives";
import { Magnetic } from "@/components/shared/magnetic";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const lead = projects.find((project) => project.slug === "project-harbor") ?? projects[0];

/** Pictures around the lead project. Each flies past at its own speed. */
const around = [
  { src: "/images/editorial/project-atlas.jpg", zoom: 5, box: "h-[30%] w-[35%] -translate-y-[96%] translate-x-[14%]" },
  { src: "/images/editorial/studio-lounge.jpg", zoom: 6, box: "h-[45%] w-[20%] -translate-y-[22%] -translate-x-[122%]" },
  { src: "/images/editorial/project-pulse.jpg", zoom: 5.5, box: "h-[25%] w-[25%] translate-x-[108%]" },
  { src: "/images/editorial/process-support.jpg", zoom: 6.5, box: "h-[26%] w-[32%] translate-y-[106%] translate-x-[8%]" },
];

function Flying({ progress, zoom, children }: { progress: MotionValue<number>; zoom: number; children: React.ReactNode }) {
  const scale = useTransform(progress, [0, 0.8], [1, zoom]);
  return (
    <motion.div style={{ scale }} className="absolute inset-0 flex items-center justify-center">
      {children}
    </motion.div>
  );
}

/** The wall of work zooms in until one project fills the screen. */
export function PortfolioZoom() {
  return useReducedMotion() ? null : <Wall />;
}

function Wall() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const captionOpacity = useTransform(scrollYProgress, [0.76, 0.9], [0, 1]);
  // Out of reach until it can be seen.
  const captionVisibility = useTransform(scrollYProgress, (value) => (value > 0.76 ? "visible" : "hidden"));

  return (
    <section ref={ref} aria-label="Featured project" className="dark relative h-[240svh] bg-background text-foreground">
      <div className="sticky top-0 h-svh overflow-hidden">
        {around.map((picture) => (
          <Flying key={picture.src} progress={scrollYProgress} zoom={picture.zoom}>
            <div className={cn("relative shrink-0 overflow-hidden rounded-md", picture.box)}>
              <Image src={picture.src} alt="" fill sizes="50vw" className="object-cover" />
            </div>
          </Flying>
        ))}
        <Flying progress={scrollYProgress} zoom={4}>
          <div className="relative h-1/4 w-1/4 shrink-0 overflow-hidden">
            <Image src={lead.image} alt="" fill quality={95} sizes="100vw" className="object-cover" />
          </div>
        </Flying>
        <motion.div
          style={{ opacity: captionOpacity, visibility: captionVisibility }}
          className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"
        >
          <div className="container-page absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-[clamp(5.5rem,12svh,7rem)] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="heading-page">{lead.name}</h2>
              <p className="mt-3 max-w-lg text-lead text-foreground/85">{lead.summary}</p>
            </div>
            <Magnetic className="w-fit shrink-0">
            <Button asChild size="lg">
              <Link href={`/work/${lead.slug}`} transitionTypes={["nav-forward"]}>
                <span>View project</span>
                <AnimatedArrow className="size-5" />
              </Link>
            </Button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
