<<<<<<< Updated upstream
import { Badge } from "@/components/ui/badge";
=======
"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { Button } from "@/components/ui/button";
import { CurrentField } from "@/components/shared/current-field";
import { Magnetic } from "@/components/shared/magnetic";
<<<<<<< Updated upstream
import { ServiceDrop } from "@/components/sections/service-drop";
import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-40 size-[34rem] rounded-full bg-aqua/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-40 size-[30rem] rounded-full bg-cyan/15 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <div className="max-w-2xl">
          <Badge className="mb-6 gap-2 px-3 py-1.5 text-xs whitespace-nowrap sm:px-4">
            <span className="size-1.5 shrink-0 rounded-full bg-cyan" />
            Smooth software for growing businesses
          </Badge>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
            Digital products that <span className="gradient-text">move with clarity.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            TechVenura designs, builds, and scales web, mobile, and cloud solutions—turning complex
            ideas into calm, dependable software that feels effortless to use.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a Project <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                <Link href="/work">
                  <Play className="size-4" aria-hidden="true" /> View Our Work
=======
import { AnimatedArrow } from "@/components/shared/motion-primitives";
import { RiseText } from "@/components/shared/rise-text";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const wideQuery = "(min-width: 640px)";

function useStrandStart() {
  const wide = React.useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(wideQuery);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(wideQuery).matches,
    () => true,
  );
  return wide ? 176 : 148;
}

export function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const bandRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = React.useState<number | null>(null);
  const [inset, setInset] = React.useState(0);
  const labelWidth = useStrandStart();

  // Strands start where the labels end, whatever the page gutter is.
  React.useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    const measure = () => setInset(band.getBoundingClientRect().left);
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative -mt-16 flex min-h-svh flex-col overflow-hidden bg-background pt-16"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="container-page relative z-10 pt-[clamp(2.5rem,9svh,6.5rem)]"
      >
        <RiseText
          text="Web, mobile and AI software your business can rely on."
          delay={120}
          className="heading-h1 max-w-[14em]"
        />
        <div
          className="rise mt-[clamp(1.5rem,4svh,2.75rem)] flex flex-col gap-7 "
          style={{ "--d": "620ms" } as React.CSSProperties}
        >
          <p className="max-w-xl text-lead text-muted-foreground">
            We design and build fast websites, mobile apps, AI automation and cloud systems.
            One team takes your project from first sketch to launch.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Magnetic strength={0.12}>
              <Button asChild size="lg">
                <Link href="/contact" transitionTypes={["nav-forward"]}>
                  <span>Start a project</span>
                  <AnimatedArrow className="size-5" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic strength={0.1}>
              <Button asChild variant="outline" size="lg">
                <Link href="/work" transitionTypes={["nav-forward"]}>
                  View our work
>>>>>>> Stashed changes
                </Link>
              </Button>
            </Magnetic>
          </div>
          <p className="mt-8 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Web · Mobile · UI/UX · AI · Cloud
          </p>
        </div>
<<<<<<< Updated upstream
        <div className="relative" id="hero-visual-slot">
          <ServiceDrop />
=======
      </motion.div>

      {/* Five services enter on the left and leave as one stream. */}
      <div className="relative mt-[clamp(1.5rem,4svh,3rem)] min-h-64 flex-1">
        <div className="absolute inset-0">
          <CurrentField
            start={inset + labelWidth}
            active={active}
            progress={scrollYProgress}
          />
        </div>
        <div className="container-page absolute inset-0">
          <div ref={bandRef} className="h-full">
            <ul className="flex h-full w-fit flex-col" onPointerLeave={() => setActive(null)}>
              {services.map((service, index) => (
                <li
                  key={service.slug}
                  className="rise flex flex-1 items-center"
                  style={{ "--d": `${760 + index * 70}ms` } as React.CSSProperties}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    transitionTypes={["nav-forward"]}
                    onPointerEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      "relative z-10 inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors duration-200 sm:text-base",
                      active === null || active === index ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
>>>>>>> Stashed changes
        </div>
      </div>
    </section>
  );
}
