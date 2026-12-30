"use client";

import * as React from "react";
import Link from "next/link";
<<<<<<< Updated upstream
import { motion } from "motion/react";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Calendar, Clock } from "lucide-react";
import {
  AnimatedArrow,
  EASE_FLUID,
  ScrollParallax,
} from "@/components/shared/motion-primitives";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
>>>>>>> Stashed changes
import type { BlogPostMeta } from "@/lib/blog";

export function BlogList({ posts, categories }: { posts: BlogPostMeta[]; categories: string[] }) {
  const [category, setCategory] = React.useState("All");
  const visible = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <div>
<<<<<<< Updated upstream
      <div role="group" aria-label="Filter posts by category" className="mb-10 flex flex-wrap gap-2">
        {categories.map((item) => (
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

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <motion.div key={post.slug} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
            <Card className="group flex h-full flex-col overflow-hidden">
              <CardContent className="flex flex-1 flex-col p-6">
                <Badge className="w-fit">{post.category}</Badge>
                <h2 className="mt-5 font-heading text-xl font-bold leading-snug">
                  <Link href={`/blog/${post.slug}`} className="rounded-sm hover:text-primary">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" aria-hidden="true" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full text-sm font-semibold text-primary"
=======
      <ContinuousTabs
        items={categories}
        value={category}
        onChange={setCategory}
        label="Filter posts by category"
        className="mb-12"
      />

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
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE_FLUID }}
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
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
                  </span>
                </div>
                <h2 className="mt-5 heading-h3">
                  <Link
                    href={`/blog/${post.slug}`}
                    transitionTypes={["nav-forward"]}
                    className="editorial-underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                  <Calendar className="size-3.5" aria-hidden="true" /> {post.formattedDate}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="editorial-underline inline-flex items-center gap-1.5 font-semibold leading-none text-foreground hover:text-accent"
>>>>>>> Stashed changes
                >
                  Read article
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
