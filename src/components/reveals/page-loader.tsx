"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Phase = "idle" | "cover" | "hold" | "open";

/** How long the panel takes to fill the screen (see .passage in globals.css). */
const COVER = 640;
/** How long the logo takes to form, counted from its own start. */
const LOGO = 1080;
/** The logo starts this long after a click, while the panel is still rising. */
const LOGO_AFTER_CLICK = 200;
/** How long the panel takes to leave. */
const LEAVE = 740;

/* A circle and the logo's droplet, drawn with the same points so one can become the other. */
const CIRCLE = [32, 18.5, 19.85, 18.5, 10, 28.35, 10, 40.5, 10, 52.65, 19.85, 62.5, 32, 62.5, 44.15, 62.5, 54, 52.65, 54, 40.5, 54, 28.35, 44.15, 18.5, 32, 18.5];
const DROPLET = [32, 3, 32, 3, 10, 25.5, 10, 40.5, 10, 52.65, 19.85, 62.5, 32, 62.5, 44.15, 62.5, 54, 52.65, 54, 40.5, 54, 25.5, 32, 3, 32, 3];

function shapeAt(progress: number) {
  const points = CIRCLE.map((from, index) => (from + (DROPLET[index] - from) * progress).toFixed(2));
  return `M${points.slice(0, 2).join(" ")}C${points.slice(2).join(" ")}Z`;
}

/** A dot springs into the droplet, then the name slides out from behind it. */
function FormingLogo({ wait }: { wait: number }) {
  const shapeRef = React.useRef<SVGPathElement>(null);

  React.useEffect(() => {
    const controls = animate(0, 1, {
      type: "spring",
      stiffness: 210,
      damping: 13,
      delay: (wait + 170) / 1000,
      onUpdate: (value) => shapeRef.current?.setAttribute("d", shapeAt(value)),
    });
    return () => controls.stop();
  }, [wait]);

  return (
    <div className="passage-logo" style={{ "--wait": `${wait}ms` } as React.CSSProperties}>
      <svg viewBox="0 0 64 66">
        <path ref={shapeRef} d={shapeAt(0)} fill="#fff" />
        <path
          className="passage-v"
          pathLength={1}
          d="M18 31C22.5 31 25 34.5 28.5 40.5C30.2 43.5 31.2 46 32 48.5C32.8 46 33.8 43.5 35.5 40.5C39 34.5 41.5 31 46 31"
        />
      </svg>
      <p>
        <span>TechVenura</span>
      </p>
    </div>
  );
}

/** The page a click leads to, or null if the browser should handle it as usual. */
function destination(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return null;
  const url = new URL(link.href, location.href);
  // Other sites, files, and jumps within the page need no loader.
  if (url.origin !== location.origin || url.pathname === location.pathname || /\.\w+$/.test(url.pathname)) return null;
  return { url, morph: link.hasAttribute("data-morph") };
}

/**
 * Full-page loader between pages. A curved panel rises over the page, the logo
 * forms while the next page loads behind it, and the panel lifts away once that
 * page is ready, redirects included.
 *
 * Links marked `data-morph` skip it: their picture grows into the next page.
 */
export function PageLoader() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [pending, startTransition] = React.useTransition();
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [quick, setQuick] = React.useState(false);
  const [seen, setSeen] = React.useState(pathname);
  const [morphTo, setMorphTo] = React.useState("");
  const busy = React.useRef(false);
  const started = React.useRef(0);

  // The page changed without a click (back, forward): start already covered.
  if (seen !== pathname) {
    setSeen(pathname);
    setMorphTo("");
    if (phase === "idle" && !reduceMotion && morphTo !== pathname) {
      setQuick(true);
      setPhase("hold");
    }
  }

  React.useEffect(() => {
    if (reduceMotion) return;
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const target = destination(event);
      if (!target) return;
      const { url, morph } = target;
      if (morph && !busy.current) {
        setMorphTo(url.pathname);
        return;
      }
      // Next's links stand down once the click is prevented, so we navigate here.
      event.preventDefault();
      if (busy.current) return;
      busy.current = true;
      started.current = performance.now() + LOGO_AFTER_CLICK;
      setQuick(false);
      setPhase("cover");
      timer = window.setTimeout(() => {
        setPhase("hold");
        startTransition(() => router.push(url.pathname + url.search + url.hash));
      }, COVER);
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.clearTimeout(timer);
      busy.current = false;
    };
  }, [router, reduceMotion]);

  // Leave when the page is ready, but never with a half-formed logo.
  React.useEffect(() => {
    if (phase !== "hold" || pending) return;
    started.current ||= performance.now();
    const rest = started.current + LOGO - performance.now();
    const timer = window.setTimeout(() => setPhase("open"), Math.max(160, rest));
    return () => window.clearTimeout(timer);
  }, [phase, pending]);

  React.useEffect(() => {
    if (phase !== "open") return;
    const timer = window.setTimeout(() => setPhase("idle"), LEAVE);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // Lets the new page hold its entrance until the panel lifts.
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    if (phase !== "idle") {
      root.dataset.passage = phase;
      return;
    }
    busy.current = false;
    started.current = 0;
    if (root.dataset.passage) root.dataset.passage = "done";
    const timer = window.setTimeout(() => delete root.dataset.passage, 2500);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "idle") return null;

  return (
    <div className="passage" data-phase={phase} data-quick={quick || undefined} aria-hidden="true">
      <div className="passage-panel">
        <FormingLogo wait={quick ? 0 : LOGO_AFTER_CLICK} />
      </div>
    </div>
  );
}
