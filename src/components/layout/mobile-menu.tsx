"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { socialIcons } from "@/components/brand/social-icons";
import { Button } from "@/components/ui/button";
import { serviceIcons } from "@/components/sections/service-card";
import { AnimatedArrow, EASE_FLUID, SPRING_SNAPPY } from "@/components/shared/motion-primitives";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const WhatsAppIcon = socialIcons.WhatsApp;
const EASE_CINEMA = [0.7, 0, 0.16, 1] as const;

type MobileMenuProps = {
  activeIndex: number;
  /** Middle of the menu button, where the panel opens from. */
  origin: { x: number; y: number };
  onClose: () => void;
};

/** The brand droplet, marking the page you are on. */
function Droplet() {
  return (
    <svg viewBox="0 0 64 64" className="size-6" aria-hidden="true">
      <defs>
        <linearGradient id="menu-droplet" x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--strand-a)" />
          <stop offset="1" stopColor="var(--strand-b)" />
        </linearGradient>
      </defs>
      <path d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z" fill="url(#menu-droplet)" />
    </svg>
  );
}

function ServiceLinks({ onClose }: { onClose: () => void }) {
  return (
    <ul className="grid gap-1 [@media(min-width:48rem)_and_(min-height:50rem)]:gap-6">
      {services.map((service) => {
        const Icon = serviceIcons[service.slug];
        return (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              transitionTypes={["nav-forward"]}
              onClick={onClose}
              className="flex min-h-12 items-center gap-3.5 rounded-xl text-base font-medium active:bg-foreground/5"
            >
              <span className="clay flex size-9 shrink-0 items-center justify-center text-accent">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {service.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Full-screen menu for phones and tablets. */
export function MobileMenu({ activeIndex, origin, onClose }: MobileMenuProps) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = React.useState(false);

  const at = `at ${origin.x}px ${origin.y}px`;
  const opening = (delay: number, exitDelay: number) =>
    reduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
      : {
          initial: { clipPath: `circle(0px ${at})` },
          animate: { clipPath: `circle(1500px ${at})`, transition: { duration: 0.85, delay, ease: EASE_CINEMA } },
          exit: { clipPath: `circle(0px ${at})`, transition: { duration: 0.5, delay: exitDelay, ease: EASE_CINEMA } },
        };
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE_FLUID },
  });

  return (
    <div id="mobile-nav-panel" className="pointer-events-auto fixed inset-0 h-dvh lg:hidden">
      {/* The brand colours lead, the menu follows close behind. */}
      <motion.div aria-hidden="true" {...opening(0, 0.08)} className="curtain absolute inset-0" />
      <motion.div {...opening(0.09, 0)} className="absolute inset-0 overflow-hidden bg-background">
        <div aria-hidden="true" className="aurora" />
        <div className="absolute inset-x-0 top-16 bottom-0 flex flex-col overflow-y-auto overscroll-contain px-(--container-px) pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="grid gap-x-14 md:grid-cols-2 md:pt-8">
            <nav aria-label="Mobile navigation">
              <ul>
                {siteConfig.nav.map((item, index) => {
                  const active = index === activeIndex;
                  const delay = 0.26 + index * 0.055;
                  const hasServices = item.href === "/services";
                  return (
                    <li key={item.href} className="relative">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          transitionTypes={["nav-forward"]}
                          aria-current={active ? "page" : undefined}
                          onClick={onClose}
                          className="flex min-h-14 flex-1 items-center gap-3 text-[1.625rem] [@media(min-width:48rem)_and_(min-height:50rem)]:min-h-20 [@media(min-width:48rem)_and_(min-height:50rem)]:text-[2rem] leading-none font-semibold tracking-[-0.02em]"
                        >
                          <span className="block overflow-hidden py-1">
                            <motion.span
                              initial={reduceMotion ? false : { y: "120%", rotate: 5 }}
                              animate={{ y: 0, rotate: 0 }}
                              transition={{ duration: 0.75, delay, ease: EASE_FLUID }}
                              className="block origin-left"
                            >
                              {item.label}
                            </motion.span>
                          </span>
                          {active && (
                            <motion.span
                              initial={reduceMotion ? false : { scale: 0, y: -26 }}
                              animate={{ scale: 1, y: 0 }}
                              transition={{ ...SPRING_SNAPPY, delay: delay + 0.3 }}
                            >
                              <Droplet />
                            </motion.span>
                          )}
                          {!hasServices && (
                            <ArrowUpRight className="ml-auto size-5 text-muted-foreground" aria-hidden="true" />
                          )}
                          {hasServices && (
                            <ArrowUpRight className="ml-auto hidden size-5 text-muted-foreground md:block" aria-hidden="true" />
                          )}
                        </Link>
                        {hasServices && (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls="menu-services"
                            aria-label="Show all services"
                            onClick={() => setExpanded((value) => !value)}
                            className="-mr-3 flex size-12 items-center justify-center text-muted-foreground md:hidden"
                          >
                            <motion.span
                              animate={{ rotate: expanded ? 45 : 0 }}
                              transition={reduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                            >
                              <Plus className="size-6" aria-hidden="true" />
                            </motion.span>
                          </button>
                        )}
                      </div>
                      {hasServices && (
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              id="menu-services"
                              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease: EASE_FLUID }}
                              className="overflow-hidden md:hidden"
                            >
                              <div className="pb-4"><ServiceLinks onClose={onClose} /></div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                      <motion.span
                        aria-hidden="true"
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay, ease: EASE_FLUID }}
                        className={cn(
                          "absolute inset-x-0 bottom-0 origin-left",
                          active ? "h-0.5 bg-gradient-to-r from-(--strand-a) to-(--strand-b)" : "h-px bg-border",
                        )}
                      />
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.div {...rise(0.5)} className="hidden md:block">
              <p className="mb-4 text-lead text-muted-foreground">What we build</p>
              <ServiceLinks onClose={onClose} />
            </motion.div>
          </div>

          <motion.div {...rise(0.62)} className="mt-auto pt-8">
            <Button asChild size="lg" className="w-full md:hidden">
              <Link href="/contact" transitionTypes={["nav-forward"]} onClick={onClose}>
                <span>Start a project</span>
                <AnimatedArrow className="size-5" />
              </Link>
            </Button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Button asChild variant="outline" size="lg" className="bg-card/60">
                <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  <span>WhatsApp</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-card/60">
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail className="size-5" aria-hidden="true" />
                  <span>Email us</span>
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
