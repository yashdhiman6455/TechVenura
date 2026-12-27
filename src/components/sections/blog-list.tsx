"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { BlogPostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogList({ posts, categories }: { posts: BlogPostMeta[]; categories: string[] }) {
  const [category, setCategory] = React.useState("All");
  const visible = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <div>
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
