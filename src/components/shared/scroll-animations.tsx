"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SmoothScroll() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({ duration: 0.9, smoothWheel: true, touchMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
<<<<<<< Updated upstream
=======
  }, []);

  React.useEffect(() => {
    ensureGsapRegistered();
    const id = window.requestAnimationFrame(() => {
      // Drop any leftover inertia from the previous page.
      lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
>>>>>>> Stashed changes
  }, [pathname]);

  return null;
}

function setupScrollAnimations() {
  gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]").forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  const process = document.querySelector<HTMLElement>("[data-gsap-process]");
  if (!process) return;

  const desktopPath = process.querySelector<SVGPathElement>("[data-gsap-process-path]");
  if (desktopPath) {
    const length = desktopPath.getTotalLength();
    gsap.set(desktopPath, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(desktopPath, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: process,
        start: "top 75%",
        end: "bottom 65%",
        scrub: 0.6,
      },
    });
  }

  const mobileLine = process.querySelector<HTMLElement>("[data-gsap-process-mobile-line]");
  if (mobileLine) {
    gsap.fromTo(
      mobileLine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: process,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.6,
        },
      }
    );
  }

  gsap.utils.toArray<HTMLElement>("[data-gsap-process-step]").forEach((step) => {
    gsap.fromTo(
      step,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: { trigger: step, start: "top 88%", once: true },
      }
    );
  });
}

export function ScrollAnimations() {
  const pathname = usePathname();

  useGSAP(
    (context) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      let cancelled = false;
      const timer = window.setTimeout(() => {
        if (cancelled) return;
        context.add(() => setupScrollAnimations());
      }, 120);

      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    },
    { dependencies: [pathname] }
  );

  return null;
}
