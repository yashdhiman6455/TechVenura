"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Magnetic } from "@/components/shared/magnetic";
import {
  AnimatedArrow,
  EASE_FLUID,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = siteConfig.nav;

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [hovered, setHovered] = React.useState<number | null>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const activeIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none sticky top-0 z-50"
    >
      <div
        className={cn(
          "transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "px-4 pt-3 sm:px-6 sm:pt-4" : "px-0 pt-0",
        )}
      >
        <motion.header
          layout={!reduceMotion}
          transition={{ duration: 0.45, ease: EASE_FLUID }}
          className={cn(
            "pointer-events-auto relative mx-auto overflow-hidden bg-[#060A14] transition-[max-width,border-radius,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled
              ? "max-w-5xl rounded-full border border-white/15 shadow-[0_24px_56px_-14px_rgba(0,0,0,0.92)]"
              : "max-w-full rounded-none border-b border-white/10",
          )}
        >
          <div
            className={cn(
              "flex h-16 items-center justify-between gap-4 transition-[padding] duration-200 lg:grid lg:grid-cols-[1fr_auto_1fr]",
              scrolled ? "px-4 sm:px-6" : "container-page",
            )}
          >
            <div className="flex items-center justify-start">
              <Link
                href="/"
                aria-label="TechVenura home"
                className="inline-flex min-h-11 items-center rounded-sm focus-visible:outline-none"
              >
                <Logo variant="white" />
              </Link>
            </div>

            <LayoutGroup id="main-nav">
              <nav
                aria-label="Main navigation"
                onMouseLeave={() => setHovered(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
                }}
                className="hidden items-center gap-1 rounded-full border border-white/12 bg-[#0B1222] p-1 lg:flex"
              >
                {NAV_ITEMS.map((item, index) => {
                  const active = index === activeIndex;
                  const isHovered = index === hovered;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHovered(index)}
                      onFocus={() => setHovered(index)}
                      className={cn(
                        "relative z-10 inline-flex min-h-11 items-center rounded-full px-4 text-[13px] font-semibold leading-none transition-colors duration-200 focus-visible:outline-none",
                        active ? "text-white" : "text-[#94A3B8] hover:text-white",
                      )}
                    >
                      {isHovered && !active && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-full bg-white/10"
                        />
                      )}
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-full bg-[#1D4ED8]"
                        />
                      )}
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </LayoutGroup>

            <div className="flex items-center justify-end gap-3">
              <ThemeToggle className="size-11 border-white/15 bg-[#0C1322] text-[#E2E8F0] hover:border-white/35 hover:text-white" />

              <Magnetic strength={0.12} className="hidden sm:inline-flex">
                <Button
                  asChild
                  size="sm"
                  className="bg-[#F8FAFC] text-[#060A14] hover:bg-[#E2E8F0]"
                >
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a Project</span>
                    <AnimatedArrow className="size-3.5" />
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
                className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#0C1322] text-[#F8FAFC] transition-colors duration-200 hover:border-white/35 focus-visible:outline-none lg:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={open ? "close" : "menu"}
                    initial={reduceMotion ? false : { rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16, ease: EASE_FLUID }}
                    className="inline-flex items-center justify-center"
                  >
                    {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="pointer-events-auto fixed inset-0 top-20 z-40 bg-black/60 lg:hidden"
            />
            <motion.div
              id="mobile-nav-panel"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: EASE_FLUID }}
              className="pointer-events-auto fixed inset-x-4 top-20 z-50 rounded-2xl border border-white/15 bg-[#060A14] p-6 text-[#F8FAFC] shadow-2xl sm:inset-x-6 lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
                {NAV_ITEMS.map((item, index) => {
                  const active = index === activeIndex;
                  return (
                    <motion.div
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.2, ease: EASE_FLUID }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-11 items-center justify-between py-3 text-base font-semibold transition-colors duration-200",
                          active ? "text-[#60A5FA]" : "text-[#E2E8F0] hover:text-white",
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-medium tracking-widest text-[#94A3B8]">
                          0{index + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="text-xs font-medium text-[#94A3B8]">Have an idea?</span>
                <Button
                  asChild
                  size="default"
                  className="flex-1 bg-[#F8FAFC] text-[#060A14] hover:bg-[#E2E8F0] sm:flex-initial"
                >
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    <span>Start a Project</span>
                    <AnimatedArrow />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
