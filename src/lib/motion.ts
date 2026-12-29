"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);
  CustomEase.create("tv-fluid", "M0,0 C0.22,1 0.36,1 1,1");
  registered = true;
}

ensureGsapRegistered();

export const MOTION = {
  ease: {
    fluid: "tv-fluid",
    expo: "tv-fluid",
    smooth: "tv-fluid",
    cubicTuple: [0.22, 1, 0.36, 1] as const,
  },
  duration: {
    micro: 0.2,
    transition: 0.48,
    section: 0.72,
    enter: 0.72,
    reveal: 0.72,
    imageReveal: 0.86,
  },
  stagger: {
    word: 0.04,
    line: 0.075,
    item: 0.07,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
