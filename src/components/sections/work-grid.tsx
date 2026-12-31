"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import { ProjectCard } from "@/components/sections/project-card";
import { EASE_FLUID } from "@/components/shared/motion-primitives";
import { projectCategories, projects } from "@/data/projects";

export function WorkGrid() {
  const [category, setCategory] = React.useState<string>("All");
  const reduceMotion = useReducedMotion();
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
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
                <ProjectCard project={project} />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
