"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type SplitTextRevealProps = {
  text: string;
  italicPhrase?: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
  className?: string;
};

export function SplitTextReveal({
  text,
  italicPhrase,
  as: Tag = "h2",
  mode = "scroll",
  delay = 0,
  stagger = 0.045,
  className,
}: SplitTextRevealProps) {
  const containerRef = React.useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const words = React.useMemo(() => text.split(" "), [text]);

  const italicRange = React.useMemo(() => {
    if (!italicPhrase) return null;
    const pWords = italicPhrase.split(" ");
    for (let i = 0; i <= words.length - pWords.length; i++) {
      if (pWords.every((pw, j) => words[i + j] === pw)) {
        return [i, i + pWords.length - 1] as const;
      }
    }
    return null;
  }, [words, italicPhrase]);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = el.querySelectorAll<HTMLElement>("[data-split-word]");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          stagger,
          ease: "power4.out",
          ...(mode === "scroll"
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              }
            : {}),
        },
      );
    },
    { scope: containerRef, dependencies: [text, mode, delay, stagger] },
  );

  return (
    <Tag ref={containerRef} aria-label={text} className={cn("font-editorial", className)}>
      {words.map((word, idx) => {
        const isItalic = italicRange ? idx >= italicRange[0] && idx <= italicRange[1] : false;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.09em] -mb-[0.09em]">
              <span
                data-split-word
                className={cn(
                  "inline-block will-change-transform",
                  isItalic && "italic text-accent",
                )}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

type MaskImageProps = {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
  delay?: number;
};

export function MaskImage({
  children,
  className,
  parallax = true,
  delay = 0,
}: MaskImageProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        wrapper,
        { clipPath: "inset(14% 0% 14% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 88%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        inner,
        { scale: 1.16 },
        {
          scale: parallax ? 1.08 : 1,
          duration: 1.25,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 88%",
            once: true,
          },
        },
      );

      if (parallax) {
        gsap.fromTo(
          inner,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    },
    { scope: wrapperRef, dependencies: [parallax, delay] },
  );

  return (
    <div ref={wrapperRef} className={cn("relative overflow-hidden", className)}>
      <div ref={innerRef} className="relative size-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

export function EditorialRule({ className }: { className?: string }) {
  const ruleRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ruleRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        },
      );
    },
    { scope: ruleRef },
  );

  return (
    <div
      ref={ruleRef}
      aria-hidden="true"
      className={cn("h-px w-full origin-left bg-border", className)}
    />
  );
}

export function ParallaxLayer({
  children,
  offset = 36,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el,
        { y: offset },
        {
          y: -offset,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [offset] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
