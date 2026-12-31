"use client";

import * as React from "react";
import Link from "next/link";
<<<<<<< Updated upstream
import { Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Section } from "@/components/shared/section";
=======
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Button } from "@/components/ui/button";
import { DropletScene } from "@/components/scenes/droplet-scene";
import { CurrentField } from "@/components/shared/current-field";
import { Magnetic } from "@/components/shared/magnetic";
>>>>>>> Stashed changes
import { AnimatedArrow } from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { ServiceDrop } from "@/components/sections/service-drop";
import { cn } from "@/lib/utils";

const FLOW_NODES = [
  "Discovery",
  "UI & UX",
  "Engineering",
  "Cloud Launch",
] as const;

<<<<<<< Updated upstream
const UPPER_PATH = "M24 46 H148 C185 46 195 20 230 20 C265 20 275 46 312 46 H436";
const LOWER_PATH = "M24 46 H148 C185 46 195 72 230 72 C265 72 275 46 312 46 H436";
=======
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
>>>>>>> Stashed changes

function HeroFlowStage() {
  return (
<<<<<<< Updated upstream
    <div
      aria-label="System delivery architecture blueprint"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A111F]/85 card-padding"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[var(--dark-surface-accent)]">
            <Layers className="size-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold tracking-[0.14em] text-[var(--dark-surface-muted)] uppercase">
            System Flow Blueprint
          </span>
        </div>
        <span className="text-xs font-semibold text-[var(--dark-surface-accent)]">
          01 — 04
        </span>
      </div>

      <div className="mt-4">
        <p className="font-heading text-xl font-bold leading-[1.2] tracking-tight text-[var(--dark-surface-ink)]">
          One unified delivery pipeline
        </p>
        <p className="mt-2 text-sm leading-[1.6] text-[var(--dark-surface-muted)]">
          Strategy, interface design, engineering, and cloud deployment connected inside one workflow.
        </p>

        <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060A14] p-4 sm:p-5">
          <svg viewBox="0 0 460 92" fill="none" aria-hidden="true" className="w-full">
            <path d={UPPER_PATH} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path d={LOWER_PATH} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path
              d={UPPER_PATH}
              stroke="#60A5FA"
              strokeOpacity="0.7"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d={LOWER_PATH}
              stroke="#2DD4BF"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <circle cx="24" cy="46" r="4.5" fill="#060A14" stroke="#60A5FA" strokeWidth="1.75" />
            <circle cx="230" cy="20" r="4" fill="#060A14" stroke="#60A5FA" strokeWidth="1.75" />
            <circle cx="230" cy="72" r="4" fill="#060A14" stroke="#2DD4BF" strokeWidth="1.75" />
            <circle cx="436" cy="46" r="4.5" fill="#2DD4BF" />
          </svg>

          <div className="mt-4 grid grid-cols-2 grid-gap sm:grid-cols-4">
            {FLOW_NODES.map((node, idx) => (
              <div
                key={node}
                className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-center"
              >
                <p className="text-xs font-bold tracking-wider text-[var(--dark-surface-accent)] uppercase">
                  0{idx + 1}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--dark-surface-ink)]">{node}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-[var(--dark-surface-muted)]">
          <Cpu className="size-4 shrink-0 text-[var(--dark-surface-accent)]" aria-hidden="true" />
          <span>Built to grow cleanly with your business</span>
=======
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
>>>>>>> Stashed changes
        </div>
      </div>
    </div>
  );
}

const HEADLINE_WORDS = [
  "Web,",
  "mobile",
  "and",
  "AI",
  "software",
  "your",
  "business",
  "can",
  "rely",
  "on.",
];

export function Hero() {
  const heroRef = React.useRef<HTMLElement>(null);
  const stageWrapRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const hero = heroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: MOTION.ease.fluid } });

        tl.fromTo(
          "[data-hero-eyebrow]",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0,
        )
          .fromTo(
            "[data-hero-word]",
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.05,
              clearProps: "transform",
            },
            0.06,
          )
          .fromTo(
            "[data-hero-sub]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" },
            0.22,
          )
          .fromTo(
            "[data-hero-actions]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" },
            0.32,
          )
          .fromTo(
            stageWrapRef.current,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, clearProps: "transform" },
            0.16,
          )
          .fromTo(
            "[data-hero-stat]",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, clearProps: "transform" },
            0.4,
          );
      });
    },
    { scope: heroRef },
  );

  return (
    <>
      <Section
        ref={heroRef}
        tone="dark"
        bordered="bottom"
        container={false}
        className="overflow-hidden border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(29,78,216,0.14),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
        />

        <div className="container-page relative">
          <div className="grid items-center grid-gap lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div data-hero-eyebrow className="inline-flex items-center gap-3">
                <span className="inline-block size-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-normal text-[var(--dark-surface-accent)]">
                  Web · Mobile · Design · AI · Cloud
                </span>
              </div>

              <h1
                aria-label="Web, mobile and AI software your business can rely on."
                className="mt-3 heading-h1 text-balance text-[var(--dark-surface-ink)]"
              >
                {HEADLINE_WORDS.map((word, idx) => {
                  const isHighlight = idx >= 8;
                  return (
                    <React.Fragment key={`${word}-${idx}`}>
                      <span
                        aria-hidden="true"
                        className="inline-block overflow-hidden align-baseline pb-[0.06em] -mb-[0.06em]"
                      >
                        <span
                          data-hero-word
                          className={cn(
                            "inline-block will-change-transform",
                            isHighlight && "text-[var(--dark-surface-accent)]",
                          )}
                        >
                          {word}
                        </span>
                      </span>
                      {idx < HEADLINE_WORDS.length - 1 ? " " : ""}
                    </React.Fragment>
                  );
                })}
              </h1>

              <p
                data-hero-sub
                className="mt-4 max-w-xl text-base leading-[1.6] text-[var(--dark-surface-muted)]"
              >
                We design and build fast websites, mobile apps, AI automation and cloud systems.
                One team takes your project from first sketch to launch.
              </p>

              <div data-hero-actions className="mt-6 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.12}>
                  <Button asChild variant="inverse" size="lg">
                    <Link href="/contact" transitionTypes={["nav-forward"]}>
                      <span>Start a Project</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic strength={0.1}>
                  <Button asChild variant="inverse-outline" size="lg">
                    <Link href="/work" transitionTypes={["nav-forward"]}>
                      <span>View Our Work</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                </Magnetic>
              </div>

              <div className="mt-6 grid grid-cols-1 grid-gap border-t border-white/10 pt-6 sm:grid-cols-3">
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    Direct access
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    Talk directly to the people building your product
                  </p>
                </div>
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    One team
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    Design, development and launch, all handled together
                  </p>
                </div>
                <div data-hero-stat>
                  <p className="font-heading text-lg font-bold text-[var(--dark-surface-accent)]">
                    Clear scope
                  </p>
                  <p className="mt-1 text-sm text-[var(--dark-surface-muted)]">
                    See working progress every week
                  </p>
                </div>
              </div>
            </div>

            <div id="hero-visual-slot" ref={stageWrapRef} className="lg:col-span-6">
              <HeroFlowStage />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="stone" bordered="bottom">
        <ServiceDrop />
      </Section>
    </>
  );
}
