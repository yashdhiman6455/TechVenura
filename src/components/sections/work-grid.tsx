"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ProjectCard } from "@/components/sections/project-card";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function WorkGrid() {
  const [category, setCategory] = React.useState<string>("All");
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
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
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
