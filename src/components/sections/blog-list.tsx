"use client";

import * as React from "react";
import Link from "next/link";
<<<<<<< Updated upstream
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { Calendar, Clock } from "lucide-react";
import {
  AnimatedArrow,
  EASE_FLUID,
  ScrollParallax,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
<<<<<<< Updated upstream
=======
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
>>>>>>> Stashed changes
import type { BlogPostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogList({ posts, categories }: { posts: BlogPostMeta[]; categories: string[] }) {
  const [category, setCategory] = React.useState("All");
  const reduceMotion = useReducedMotion();
  const visible = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <div>
<<<<<<< Updated upstream
      <LayoutGroup id="blog-filter">
        <div
          role="group"
          aria-label="Filter posts by category"
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-5"
        >
          {categories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex h-9 items-center rounded-full border px-4 text-xs font-semibold leading-none transition-colors",
                  active
                    ? "border-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blog-filter-pill"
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
=======
      <ContinuousTabs
        items={categories}
        value={category}
        onChange={setCategory}
        label="Filter posts by category"
        className="mb-12"
      />
>>>>>>> Stashed changes

      <motion.div layout className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              No articles match this category yet. Select All to read our guides.
            </p>
          ) : (
            visible.map((post, index) => (
            <motion.div
              key={post.slug}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE_FLUID, delay: index * 0.07 }}
              className="h-full"
            >
              <ScrollParallax
                offset={index % 3 === 1 ? 18 : 8}
                className="h-full"
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-border/80 pb-4">
                  <span className="editorial-kicker">
                    0{index + 1} · {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
                  </span>
                </div>
                <h2 className="mt-5 font-heading text-xl font-bold leading-snug tracking-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    transitionTypes={["nav-forward"]}
                    className="editorial-underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Calendar className="size-3.5" aria-hidden="true" /> {post.formattedDate}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  transitionTypes={["nav-forward"]}
<<<<<<< Updated upstream
                  className="editorial-underline inline-flex items-center gap-1.5 text-sm font-semibold leading-none text-foreground hover:text-accent"
=======
                  className="editorial-underline inline-flex items-center gap-1.5 font-semibold leading-none text-foreground hover:text-accent"
>>>>>>> Stashed changes
                >
                  <span>Read Article</span>
                  <AnimatedArrow className="size-3.5" />
                </Link>
              </div>
                </article>
              </ScrollParallax>
            </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
