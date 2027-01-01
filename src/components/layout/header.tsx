"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { TextRoll } from "@/components/premium/text-roll";
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow, SPRING_SNAPPY } from "@/components/shared/motion-primitives";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = siteConfig.nav;

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [hovered, setHovered] = React.useState<number | null>(null);
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 });
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  // Articles have their own reading line at the top of the screen.
  const showProgress = scrolled && !open && !pathname.startsWith("/blog/");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const activeIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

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
    // The page behind the menu is out of reach while it is open.
    const behind = document.querySelectorAll<HTMLElement>("#main-content, footer");
    behind.forEach((element) => { element.inert = true; });
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      behind.forEach((element) => { element.inert = false; });
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div
      className="pointer-events-none sticky top-0 z-50 h-16"
    >
      <div
        className={cn(
          "relative z-10 transition-[padding] duration-500 ease-(--ease-fluid)",
          scrolled && !open ? "px-3 pt-3 sm:px-5" : "p-0",
        )}
      >
        {/* The name sits here, not on a parent: a named parent would stop the glass from blurring. */}
        <header
          style={{ viewTransitionName: "site-header" }}
          className={cn(
            "pointer-events-auto relative mx-auto rounded-full border transition-[background-color,border-color,box-shadow] duration-500 ease-(--ease-fluid)",
            scrolled && !open
              ? "max-w-(--container-max) border-border glass"
              : "max-w-full border-transparent bg-transparent",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-8 -bottom-px h-px overflow-hidden transition-opacity duration-500",
              showProgress ? "opacity-100" : "opacity-0",
            )}
          >
            <motion.span
              style={{ scaleX: progress }}
              className="block size-full origin-left bg-gradient-to-r from-transparent via-(--strand-a) to-(--strand-b)"
            />
          </span>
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
                      <TextRoll className="relative">{item.label}</TextRoll>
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
                onClick={(event) => {
                  const box = event.currentTarget.getBoundingClientRect();
                  setOrigin({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
                  setOpen((value) => !value);
                }}
                className="flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground lg:hidden"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-5" aria-hidden="true">
                  {/* Two lines that swing into a cross. */}
                  {[-1, 1].map((side) => (
                    <motion.line
                      key={side}
                      x1="3"
                      x2="17"
                      y1="10"
                      y2="10"
                      initial={false}
                      animate={open ? { y: 0, rotate: side * 45 } : { y: side * 3.5, rotate: 0 }}
                      transition={reduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                    />
                  ))}
                </svg>
              </button>
            </div>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {open && (
          <MobileMenu key="menu" activeIndex={activeIndex} origin={origin} onClose={() => setOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
