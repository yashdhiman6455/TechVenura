"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
<<<<<<< Updated upstream
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useMotionValue } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
=======
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow, EASE_FLUID, SPRING_SNAPPY } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = siteConfig.nav;

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolled() {
  return window.scrollY > 16;
}

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const scrolled = React.useSyncExternalStore(subscribeScroll, getScrolled, () => false);
  const [open, setOpen] = React.useState(false);
  const [hovered, setHovered] = React.useState<number | null>(null);

  const navRef = React.useRef<HTMLElement>(null);
  const linkRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const pillX = useSpring(0, { stiffness: 320, damping: 32 });
  const pillWidth = useSpring(0, { stiffness: 320, damping: 32 });
  const pillOpacity = useMotionValue(0);

  const activeIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  const targetIndex = hovered ?? activeIndex;

  React.useEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      const link = targetIndex >= 0 ? linkRefs.current[targetIndex] : null;
      if (!nav || !link) {
        pillOpacity.set(0);
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      pillX.set(linkRect.left - navRect.left);
      pillWidth.set(linkRect.width);
      pillOpacity.set(1);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [targetIndex, pillX, pillWidth, pillOpacity]);

  React.useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onDesktop = () => setOpen(false);
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
<<<<<<< Updated upstream
    <div className="sticky top-0 z-50 h-[76px] px-3 pt-3 sm:h-[84px] sm:px-5 sm:pt-4">
      <header
        className={cn(
          "relative mx-auto flex h-15 max-w-7xl items-center justify-between gap-3 overflow-hidden rounded-full border px-3 transition-[height,box-shadow,background-color,border-color] duration-300 sm:px-5",
          scrolled
            ? "h-12 border-aqua/35 bg-card/85 shadow-[0_16px_40px_-18px_rgba(6,40,61,0.45)] backdrop-blur-xl dark:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.75)]"
            : "h-15 border-white/30 bg-card/65 shadow-[0_10px_30px_-22px_rgba(6,40,61,0.4)] backdrop-blur-md dark:border-white/10"
        )}
      >
        <Link href="/" aria-label="TechVenura home" className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua">
          <Logo dropRipple />
        </Link>

        <nav
          ref={navRef}
          aria-label="Main navigation"
          onMouseLeave={() => setHovered(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
          }}
          className="relative hidden items-center gap-1 rounded-full border border-border/60 bg-background/40 p-1 backdrop-blur-md lg:flex"
        >
          <motion.span
            aria-hidden="true"
            style={{ x: pillX, width: pillWidth, opacity: pillOpacity }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 32 }}
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full border border-aqua/45 bg-aqua/20 shadow-[0_0_22px_-8px_rgba(71,181,255,0.85)] dark:bg-aqua/15"
          />
          {NAV_ITEMS.map((item, index) => {
            const active = index === activeIndex;
            return (
              <Link
                key={item.href}
                ref={(element) => {
                  linkRefs.current[index] = element;
                }}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => setHovered(index)}
                onFocus={() => setHovered(index)}
                className={cn(
                  "relative z-10 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua",
                  active ? "text-ocean dark:text-foam" : "text-foreground/80 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button asChild className="tv-shimmer hidden sm:inline-flex">
            <Link href="/contact">
              Start a Project <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 items-center justify-center rounded-full border border-border/80 bg-card/70 text-foreground backdrop-blur-md transition-colors hover:border-aqua/50 hover:bg-aqua/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-aqua via-cyan to-blue"
        />
      </header>
=======
    <div
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none sticky top-0 z-50 h-16"
    >
      <div
        className={cn(
          "relative z-10 transition-[padding] duration-500 ease-(--ease-fluid)",
          scrolled && !open ? "px-3 pt-3 sm:px-5" : "p-0",
        )}
      >
        <header
          className={cn(
            "pointer-events-auto relative mx-auto rounded-full border transition-[background-color,border-color,box-shadow] duration-500 ease-(--ease-fluid)",
            scrolled && !open
              ? "max-w-(--container-max) border-border bg-background/95 shadow-[0_18px_44px_-24px_rgba(5,12,24,0.45)] backdrop-blur-xl"
              : "max-w-full border-transparent bg-transparent",
          )}
        >
          <div
            className={cn(
              "flex h-16 items-center justify-between gap-4 transition-[padding] duration-500 ease-(--ease-fluid) lg:grid lg:grid-cols-[1fr_auto_1fr]",
              scrolled && !open ? "px-5" : "px-[max(var(--container-px),calc((100vw-var(--container-max))/2+var(--container-px)))]",
            )}
          >
            <Link
              href="/"
              aria-label="TechVenura home"
              transitionTypes={["nav-back"]}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-self-start rounded-full"
            >
              <Logo />
            </Link>

            <LayoutGroup id="main-nav">
              <nav
                aria-label="Main navigation"
                onMouseLeave={() => setHovered(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
                }}
                className="hidden items-center lg:flex"
              >
                {NAV_ITEMS.map((item, index) => {
                  const active = index === activeIndex;
                  const marked = hovered === null ? active : index === hovered;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      transitionTypes={["nav-forward"]}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHovered(index)}
                      onFocus={() => setHovered(index)}
                      className={cn(
                        "relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-200",
                        active || marked ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {marked && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute inset-x-0 inset-y-1 rounded-full bg-foreground/[0.08]"
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </LayoutGroup>

            <div className="flex items-center justify-end gap-2.5">
              <ThemeToggle />
              <Magnetic strength={0.12} className="hidden sm:inline-flex">
                <Button asChild size="sm">
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a project</span>
                    <AnimatedArrow className="size-4" />
                  </Link>
                </Button>
              </Magnetic>
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav-panel"
                onClick={() => setOpen((value) => !value)}
                className="flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground lg:hidden"
              >
                {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </header>
      </div>
>>>>>>> Stashed changes

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-panel"
<<<<<<< Updated upstream
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            className="fixed inset-x-3 top-[76px] z-50 overflow-hidden rounded-3xl border border-aqua/30 bg-card/95 p-3 shadow-[0_24px_60px_-20px_rgba(6,40,61,0.55)] backdrop-blur-xl sm:inset-x-5 sm:top-[84px] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, index) => {
                const active = index === activeIndex;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua",
                      active
                        ? "border border-aqua/40 bg-aqua/20 text-ocean dark:text-foam"
                        : "text-foreground/85 hover:bg-secondary"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-3">
              <span className="text-xs font-semibold text-muted-foreground">Theme</span>
              <ThemeToggle />
              <Button asChild className="tv-shimmer ml-auto flex-1">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Start a Project <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
=======
            initial={reduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.16, 1] }}
            className="pointer-events-auto fixed inset-0 flex flex-col justify-between overflow-y-auto bg-background px-(--container-px) pt-24 pb-8 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item, index) => {
                const active = index === activeIndex;
                return (
                  <motion.div
                    key={item.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + index * 0.05, duration: 0.6, ease: EASE_FLUID }}
                  >
                    <Link
                      href={item.href}
                      transitionTypes={["nav-forward"]}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block py-2 font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.02em]",
                        active ? "text-accent" : "text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <Button asChild size="lg" className="mt-8 w-full">
              <Link href="/contact" transitionTypes={["nav-forward"]} onClick={() => setOpen(false)}>
                <span>Start a project</span>
                <AnimatedArrow />
              </Link>
            </Button>
>>>>>>> Stashed changes
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
