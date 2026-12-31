<<<<<<< Updated upstream
"use client";

import * as React from "react";
import { KineticText, SplitLineReveal } from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
=======
import * as React from "react";
import { RiseText } from "@/components/shared/rise-text";
>>>>>>> Stashed changes
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Something to look at beside the title. */
  visual?: React.ReactNode;
  /** Lets the visual run to the edge of the window. */
  bleed?: boolean;
  className?: string;
};

<<<<<<< Updated upstream
export function PageHeader({ eyebrow, title, description, className }: PageHeaderProps) {
  const headerRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = headerRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.22, defaults: { ease: MOTION.ease.expo } });
        tl.fromTo(
          "[data-header-eyebrow]",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
        ).fromTo(
          "[data-header-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65 },
          "-=0.3",
        );
      });
    },
    { scope: headerRef },
  );

=======
export function PageHeader({ title, description, visual, bleed, className }: PageHeaderProps) {
>>>>>>> Stashed changes
  return (
    <section
      ref={headerRef}
      className={cn(
        "relative overflow-hidden bg-[#06101E] py-10 text-[#F8FAFC] sm:py-14",
        className,
      )}
    >
<<<<<<< Updated upstream
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]"
      />
      <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 size-[26rem] rounded-full bg-[#0D9488]/18 blur-3xl"
      />

      <div className="container-page relative">
        <p
          data-header-eyebrow
          className="text-xs font-semibold tracking-[0.18em] text-[#38BDF8] uppercase"
        >
          {eyebrow}
        </p>
        <div
          data-header-rule
          aria-hidden="true"
          className="mt-2.5 mb-4 h-px w-12 origin-left bg-[#38BDF8]/65"
        />

        <KineticText
          as="h1"
          mode="mount"
          text={title}
          delay={0.26}
          className="max-w-4xl text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] text-balance text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]"
        />

        <SplitLineReveal
          as="p"
          mode="mount"
          delay={0.4}
          text={description}
          className="mt-4 max-w-2xl text-sm leading-[1.65] text-[#CBD5E1] sm:text-base"
        />
=======
      <div aria-hidden="true" className="aurora" />
      <div
        className={cn(
          "container-page relative py-14 sm:py-20 lg:py-24",
          bleed && "pb-4! lg:flex lg:min-h-[34rem] lg:items-center",
          visual && !bleed && "grid items-center gap-x-10 gap-y-6 pb-8! sm:pb-10! lg:grid-cols-12 lg:py-10!",
        )}
      >
        <div className={cn(visual && "lg:col-span-6", bleed && "lg:max-w-[44%]")}>
          <RiseText text={title} delay={80} className="heading-page max-w-5xl" />
          <p
            className="rise mt-6 max-w-2xl text-lead text-muted-foreground"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            {description}
          </p>
        </div>
        {visual && !bleed && <div className="lg:col-span-6">{visual}</div>}
>>>>>>> Stashed changes
      </div>
      {bleed && (
        <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:left-1/2 lg:h-auto">{visual}</div>
      )}
    </section>
  );
}
