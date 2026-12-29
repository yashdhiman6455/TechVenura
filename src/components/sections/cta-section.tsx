"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Section } from "@/components/shared/section";
import {
  AnimatedArrow,
  KineticText,
  Reveal,
  ScrollGlowBackdrop,
  SplitLineReveal,
} from "@/components/shared/motion-primitives";
import { RotatingSeal } from "@/components/shared/rotating-seal";
import { gsap, ensureGsapRegistered, useGSAP } from "@/lib/motion";
import { siteConfig } from "@/data/site";

export function CtaSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const ringScrollRef = React.useRef<HTMLDivElement>(null);
  const ringSpinRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      ensureGsapRegistered();
      const section = sectionRef.current;
      const container = containerRef.current;
      if (!section || !container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          container,
          {
            y: 110,
            scale: 0.88,
            rotateX: 9,
            transformPerspective: 1100,
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            transformPerspective: 1100,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 98%",
              end: "top 40%",
              scrub: 0.7,
            },
          },
        );

        if (ringScrollRef.current && ringSpinRef.current) {
          gsap.fromTo(
            ringScrollRef.current,
            { rotation: -60 },
            {
              rotation: 120,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
          gsap.to(ringSpinRef.current, {
            rotation: 360,
            duration: 48,
            repeat: -1,
            ease: "none",
          });
        }
      });
    },
    { scope: sectionRef },
  );

  const mouseX = useMotionValue(420);
  const mouseY = useMotionValue(180);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotBg = useMotionTemplate`radial-gradient(500px circle at ${smoothX}px ${smoothY}px, rgba(45, 212, 191, 0.22), transparent 70%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <Section
      ref={sectionRef}
      tone="stone"
      bordered="top"
      aria-labelledby="cta-heading"
    >
      <div
        ref={containerRef}
        onPointerMove={onPointerMove}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0B1426] via-[#132A54] to-[#0B4F54] card-padding text-center text-[#F8FAFC] shadow-[0_28px_80px_-30px_rgba(7,13,25,0.75)] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,black,transparent)]"
        />
        <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
        <ScrollGlowBackdrop variant="emerald" />
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotBg }}
            className="pointer-events-none absolute inset-0"
          />
        )}
        <div
          ref={ringScrollRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div
            ref={ringSpinRef}
            className="size-full rounded-full border border-dashed border-[#2DD4BF]/25"
          />
        </div>

        <div className="absolute top-6 right-6 z-10 hidden md:block">
          <RotatingSeal
            size="md"
            tone="dark"
            text="START A PROJECT • TECHVENURA • "
            href="/contact"
            ariaLabel="Start a new software engineering engagement"
          />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <Reveal y={14}>
            <p className="text-xs font-bold tracking-[0.18em] text-[#5EEAD4] uppercase">
              Next Step
            </p>
          </Reveal>

          <KineticText
            id="cta-heading"
            as="h2"
            mode="inView"
            text="Have a project in mind? Let's talk."
            highlight="Let's talk."
            highlightClassName="bg-gradient-to-r from-[#F8FAFC] via-[#7DD3FC] to-[#5EEAD4] bg-clip-text text-transparent"
            className="mt-3 heading-h2 text-balance"
          />

          <SplitLineReveal
            as="p"
            mode="scroll"
            delay={0.08}
            text="Share your idea and we'll suggest a practical way to get started."
            className="mx-auto mt-4 max-w-xl text-base leading-[1.6] text-[#E2E8F0]"
          />

          <Reveal delay={0.14} y={14}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.14}>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F8FAFC] text-[#070D19] hover:bg-[#E2E8F0]"
                >
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a Project</span>
                    <AnimatedArrow />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic strength={0.12}>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/[0.06] text-[#F8FAFC] hover:border-[#5EEAD4]/60 hover:bg-white/[0.12]"
                >
                  <Link href={`mailto:${siteConfig.email}`}>
                    <Mail className="size-4" aria-hidden="true" />
                    <span>Email Us</span>
                  </Link>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
