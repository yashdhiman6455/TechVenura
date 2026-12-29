"use client";

import * as React from "react";
import { gsap, ensureGsapRegistered, prefersReducedMotion } from "@/lib/motion";

export function CustomCursor() {
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const [label, setLabel] = React.useState<string>("");

  React.useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3.out" });
    let visible = false;
    let currentLabel = "";

    const show = (nextLabel: string) => {
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (!visible) {
        visible = true;
        gsap.to(cursor, {
          scale: 1,
          opacity: 1,
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    const hide = () => {
      if (visible) {
        visible = false;
        gsap.to(cursor, {
          scale: 0.6,
          opacity: 0,
          duration: 0.18,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      xTo(e.clientX);
      yTo(e.clientY);

      const target =
        e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      const cursorText = target?.dataset.cursor;
      if (cursorText) {
        show(cursorText);
      } else {
        hide();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", hide);
      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden items-center justify-center rounded-full border border-white/25 bg-[#070D19]/92 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase opacity-0 shadow-xl backdrop-blur-md will-change-transform lg:flex"
    >
      <span>{label}</span>
    </div>
  );
}
