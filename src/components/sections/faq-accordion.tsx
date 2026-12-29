"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { EASE_FLUID, ScrollScene, SPRING_SNAPPY } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <LayoutGroup id="faq-items">
      <div className="divide-y divide-border border-y border-border">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-trigger-${index}`;

          return (
            <ScrollScene
              key={item.question}
              from="bottom"
              distance={52 + index * 12}
              yOffset={28}
              className="relative transition-colors"
            >
              {isOpen && (
                <motion.span
                  layoutId="faq-active-bar"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-0 w-[2px] rounded-full bg-accent"
                />
              )}

              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 py-4 pl-4 text-left focus-visible:outline-none"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-semibold tracking-[0.18em] text-accent">
                    0{index + 1}
                  </span>
                  <span
                    className={cn(
                      "font-heading text-lg font-bold tracking-tight transition-colors sm:text-xl",
                      isOpen ? "text-foreground" : "text-foreground/85 group-hover:text-foreground",
                    )}
                  >
                    {item.question}
                  </span>
                </div>

                <motion.span
                  animate={reduceMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                  transition={SPRING_SNAPPY}
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen
                      ? "border-foreground bg-primary text-primary-foreground"
                      : "border-border text-foreground group-hover:border-foreground/50",
                  )}
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: EASE_FLUID }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4 pl-10 pr-6 text-base leading-[1.6] text-muted-foreground sm:pl-12 sm:pr-12">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </ScrollScene>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
