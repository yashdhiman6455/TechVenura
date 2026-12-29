"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ProjectCard } from "@/components/sections/project-card";
import {
  EASE_FLUID,
  ScrollCascadeDeck,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function WorkGrid() {
  const [category, setCategory] = React.useState<string>("All");
  const reduceMotion = useReducedMotion();
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
      <LayoutGroup id="work-filter">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-5"
        >
          {projectCategories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex h-9 cursor-pointer items-center rounded-full border px-4 text-xs font-semibold leading-none transition-colors",
                  active
                    ? "border-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                  />
                )}
                {item}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.div layout className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              No projects in this category yet. Select All to view all concept projects.
            </p>
          ) : (
            visible.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: EASE_FLUID }}
                className="h-full"
              >
                <ScrollCascadeDeck column={index % 3} className="h-full">
                  <ProjectCard project={project} index={index} />
                </ScrollCascadeDeck>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
