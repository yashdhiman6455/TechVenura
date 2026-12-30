"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
<<<<<<< Updated upstream
import { ProjectCard } from "@/components/sections/project-card";
=======
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import { ProjectCard } from "@/components/sections/project-card";
import { EASE_FLUID } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { projectCategories, projects } from "@/data/projects";

export function WorkGrid() {
  const [category, setCategory] = React.useState<string>("All");
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
<<<<<<< Updated upstream
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              category === item
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-secondary"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
=======
      <ContinuousTabs
        items={projectCategories}
        value={category}
        onChange={setCategory}
        label="Filter projects by category"
        className="mb-12"
      />

      <motion.div layout className="grid items-stretch gap-x-10 gap-y-14 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <p className="col-span-full py-12 text-center text-muted-foreground">
              No projects in this category yet. Select All to view all concept projects.
            </p>
          ) : (
            visible.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: EASE_FLUID }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))
          )}
>>>>>>> Stashed changes
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
