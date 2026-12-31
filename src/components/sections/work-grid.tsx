"use client";

import * as React from "react";
<<<<<<< Updated upstream
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ProjectCard } from "@/components/sections/project-card";
import {
  EASE_FLUID,
  ScrollCascadeDeck,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import { ProjectCard } from "@/components/sections/project-card";
import { EASE_FLUID } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function WorkGrid() {
  const [category, setCategory] = React.useState<string>("All");
  const reduceMotion = useReducedMotion();
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
<<<<<<< Updated upstream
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
=======
      <ContinuousTabs
        items={projectCategories}
        value={category}
        onChange={setCategory}
        label="Filter projects by category"
        className="mb-12"
      />

      <motion.div layout className="grid items-stretch gap-x-10 gap-y-14 sm:grid-cols-2">
>>>>>>> Stashed changes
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
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE_FLUID, delay: index * 0.07 }}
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
