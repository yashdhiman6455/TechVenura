"use client";

<<<<<<< Updated upstream
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
=======
import * as React from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Plus } from "lucide-react";
>>>>>>> Stashed changes
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
<<<<<<< Updated upstream
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <AccordionItem key={item.question} value={`item-${index}`}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
=======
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

              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
              >
                <span
                    className={cn(
                      "heading-h3 transition-colors",
                      isOpen ? "text-foreground" : "text-foreground/85 group-hover:text-foreground",
                    )}
                  >
                    {item.question}
                  </span>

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
                    <div className="max-w-2xl pb-7 pr-14 text-muted-foreground">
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
>>>>>>> Stashed changes
  );
}
