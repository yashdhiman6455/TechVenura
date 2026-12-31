"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Button } from "@/components/ui/button";
import { DropletScene } from "@/components/scenes/droplet-scene";
import { CurrentField } from "@/components/shared/current-field";
import { Magnetic } from "@/components/shared/magnetic";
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

const desktopQuery = "(min-width: 1024px)";

/** null until mounted, so the 3D droplet is only ever created once, in one place. */
function useDesktop() {
  return React.useSyncExternalStore<boolean | null>(
    (notify) => {
      const query = window.matchMedia(desktopQuery);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(desktopQuery).matches,
    () => null,
  );
}

export function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const bandRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = React.useState<number | null>(null);
  const [inset, setInset] = React.useState(0);
  const labelWidth = useStrandStart();
  const desktop = useDesktop();
  const dropRef = React.useRef<HTMLDivElement>(null);
  const [fall, setFall] = React.useState(0);

  // Strands start where the labels end, whatever the page gutter is.
  React.useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    const measure = () => setInset(band.getBoundingClientRect().left);
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  // Distance from where the droplet hangs to the middle of the stream.
  React.useEffect(() => {
    const drop = dropRef.current;
    const band = bandRef.current;
    const section = ref.current;
    if (!desktop || !drop || !band || !section) return;
    const measure = () => {
      const box = band.getBoundingClientRect();
      const top = section.getBoundingClientRect().top;
      setFall(box.top - top + box.height / 2 - (drop.offsetTop + drop.offsetHeight / 2));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  // Falls like a drop: slowly at first, then into the current, where it dissolves.
  const dropY = useTransform(scrollYProgress, (value) => fall * Math.min(1, value / 0.42) ** 2);
  const dropScale = useTransform(scrollYProgress, [0, 0.42], [1, 0.55]);
  const melt = useTransform(scrollYProgress, [0.38, 0.6], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative -mt-16 flex min-h-svh flex-col overflow-hidden bg-background pt-16 pb-[clamp(2rem,6svh,4rem)]"
    >
      <div aria-hidden="true" className="aurora" />
      <motion.div
        style={reduceMotion ? undefined : { opacity: copyOpacity }}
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
            <Magnetic strength={0.12} className="max-[27rem]:w-full">
              <Button asChild size="lg" className="max-[27rem]:w-full">
                <Link href="/contact" transitionTypes={["nav-forward"]}>
                  <span>Start a project</span>
                  <AnimatedArrow className="size-5" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic strength={0.1} className="max-[27rem]:w-full">
              <Button asChild variant="outline" size="lg" className="max-[27rem]:w-full">
                <Link href="/work" transitionTypes={["nav-forward"]}>
                  View our work
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      {desktop && (
        <motion.div
          ref={dropRef}
          style={reduceMotion ? undefined : { y: dropY, scale: dropScale }}
          className="pointer-events-none absolute top-[clamp(4.5rem,8svh,6rem)] right-[max(var(--container-px),calc((100vw-var(--container-max))/2+var(--container-px)))] z-10 size-[min(25rem,46svh,30vw)]"
        >
          <DropletScene melt={melt} className="size-full" />
        </motion.div>
      )}

      {/* Five services enter on the left and leave as one stream. */}
      <div className="relative mt-[clamp(2.5rem,6svh,4.5rem)] min-h-72 flex-1">
        <div className="absolute inset-0">
          <CurrentField
            start={inset + labelWidth}
            active={active}
            progress={scrollYProgress}
          />
        </div>
        {desktop === false && (
          <div className="pointer-events-none absolute top-1/2 right-0 size-40 -translate-y-1/2 sm:right-8 sm:size-56">
            <DropletScene className="size-full" />
          </div>
        )}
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
        </div>
      </div>
    </section>
  );
}
