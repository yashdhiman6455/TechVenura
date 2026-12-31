"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedArrow, EASE_FLUID } from "@/components/shared/motion-primitives";
import { DropIcon } from "@/components/sections/drop-icon";
import { serviceDropOptions, type ServiceDropId } from "@/data/service-drop";
import { cn } from "@/lib/utils";

const visuals: Record<ServiceDropId, { image: string; alt: string; serviceHref: string }> = {
  website: {
    image: "/images/editorial/project-atlas.jpg",
    alt: "Desktop monitors on a wooden desk in front of tall windows",
    serviceHref: "/services/web-development",
  },
  mobile: {
    image: "/images/editorial/project-pulse.jpg",
    alt: "Matte black smartphone resting on dark stone",
    serviceHref: "/services/mobile-apps",
  },
  automation: {
    image: "/images/editorial/studio-lounge.jpg",
    alt: "Meeting room with a long wooden table and black-framed windows",
    serviceHref: "/services/ai-and-automation",
  },
  cloud: {
    image: "/images/editorial/project-harbor.jpg",
    alt: "Modern glass office building lit up at dusk",
    serviceHref: "/services/cloud-and-devops",
  },
};

export function ServiceDrop() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const reduceMotion = useReducedMotion();

  const active = serviceDropOptions[activeIndex];
  const visual = visuals[active.id];

  return (
    <Section aria-labelledby="scope-heading">
      <SectionHeading
        split
        id="scope-heading"
        title="What do you need to build?"
        className="section-header-gap"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <ul className="border-t border-border lg:col-span-5">
          {serviceDropOptions.map((option, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={option.id} className="relative border-b border-border">
                {isActive && (
                  <motion.span
                    layoutId="scope-active"
                    transition={{ type: "spring", stiffness: 320, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-(--strand-a) to-(--strand-b)"
                  />
                )}
                <h3>
                  <button
                    id={`scope-button-${option.id}`}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`scope-details-${option.id}`}
                    onClick={() => setActiveIndex(index)}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <DropIcon
                      id={option.id}
                      className={cn(
                        "size-6 shrink-0 transition-colors duration-300",
                        isActive ? "text-accent" : "text-muted-foreground",
                      )}
                    />
                    <span
                      className={cn(
                        "font-heading text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug font-semibold tracking-[-0.015em] transition-colors duration-300",
                        isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                </h3>
                {/* Rows open and close together, so the list keeps its height. */}
                <div
                  id={`scope-details-${option.id}`}
                  role="region"
                  aria-labelledby={`scope-button-${option.id}`}
                  inert={!isActive}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-fluid)",
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="-mx-1 overflow-hidden px-1 sm:pl-11">
                    <p className="text-muted-foreground">{option.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {option.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check className="mt-1 size-4 shrink-0 text-current-line" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 pb-7">
                      <Button asChild>
                        <Link href={option.href} transitionTypes={["nav-forward"]}>
                          <span>{option.ctaLabel}</span>
                          <AnimatedArrow />
                        </Link>
                      </Button>
                      <Link
                        href={visuals[option.id].serviceHref}
                        transitionTypes={["nav-forward"]}
                        className="inline-flex min-h-11 items-center font-semibold"
                      >
                        <span className="editorial-underline">See {option.projectType}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={active.id}
              initial={reduceMotion ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
              animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.8, ease: [0.7, 0, 0.16, 1] }}
              className="absolute inset-0"
            >
              <motion.div
                initial={reduceMotion ? false : { scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: EASE_FLUID }}
                className="relative size-full"
              >
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
              <p className="dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-6 pt-20 pb-6 text-foreground sm:px-8 sm:pb-8">
                <span className="heading-h3 block max-w-md">{active.title}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
