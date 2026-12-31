"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/** A small cinema frame that opens to the full screen as you scroll. */
export function VideoReveal() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const stopped = React.useRef(false);
  const [playing, setPlaying] = React.useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 70%", "end end"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0.1, 0.75],
    ["inset(26% 24% 26% 24% round 28px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const scale = useTransform(scrollYProgress, [0.1, 0.75], [1.3, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.66, 0.85], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.66, 0.85], [28, 0]);

  // The file is only fetched, and only plays, while the section is on screen.
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) video.pause();
      else if (!stopped.current) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="reel-heading"
      className={cn("relative bg-muted", !reduceMotion && "h-[190svh]")}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          style={reduceMotion ? undefined : { clipPath }}
          className="dark absolute inset-0 bg-background text-foreground"
        >
          <motion.video
            ref={videoRef}
            style={reduceMotion ? undefined : { scale }}
            className="size-full object-cover"
            src="/video/reel.mp4"
            poster="/video/reel-poster.webp"
            preload="none"
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent" />
          <motion.div
            style={reduceMotion ? undefined : { opacity: captionOpacity, y: captionY }}
            className="container-page absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-[clamp(5.5rem,12svh,7rem)]"
          >
            <h2 id="reel-heading" className="heading-page max-w-[14em]">
              The same people, from first sketch to launch.
            </h2>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause video" : "Play video"}
              className="glass flex size-12 shrink-0 items-center justify-center rounded-full"
            >
              {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
