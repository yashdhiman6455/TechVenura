"use client";

import * as React from "react";
import { KineticText, SplitLineReveal } from "@/components/shared/motion-primitives";
import { gsap, MOTION, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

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

  return (
    <section
      ref={headerRef}
      className={cn(
        "relative overflow-hidden bg-[#06101E] py-10 text-[#F8FAFC] sm:py-14",
        className,
      )}
    >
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
      </div>
    </section>
  );
}
