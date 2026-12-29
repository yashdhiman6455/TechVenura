"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function CinematicIntro() {
  const [dismissed, setDismissed] = React.useState(false);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const wordRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (dismissed) return;
      const overlay = overlayRef.current;
      const word = wordRef.current;
      const line = lineRef.current;
      if (!overlay || !word || !line) return;

      const shouldSkip =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.sessionStorage.getItem("tv-intro-seen") === "1";

      if (shouldSkip) {
        gsap.set(overlay, { display: "none" });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem("tv-intro-seen", "1");
          setDismissed(true);
        },
      });

      tl.fromTo(
        word,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
      )
        .fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power3.inOut" },
          "-=0.25",
        )
        .to(word, { yPercent: -45, opacity: 0, duration: 0.35, ease: "power2.in" }, "+=0.18")
        .to(
          overlay,
          { yPercent: -100, duration: 0.72, ease: "power4.inOut" },
          "-=0.15",
        );
    },
    { scope: overlayRef, dependencies: [dismissed] },
  );

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#06101E] text-[#F8FAFC]"
    >
      <div className="overflow-hidden px-6 py-2">
        <div ref={wordRef} className="font-heading text-4xl font-medium tracking-tight sm:text-5xl">
          Tech<span className="italic text-[#60A5FA]">Venura</span>
        </div>
      </div>
      <div
        ref={lineRef}
        className="mt-4 h-px w-36 origin-left bg-[#38BDF8]/65"
      />
      <p className="mt-3 text-[10px] tracking-[0.34em] text-[#94A3B8] uppercase">
        Software · Design · AI
      </p>
    </div>
  );
}
