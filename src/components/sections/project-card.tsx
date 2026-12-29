"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  AnimatedArrow,
  MaskReveal,
  SpotlightCard,
} from "@/components/shared/motion-primitives";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index = 0,
  surface = "default",
}: {
  project: Project;
  index?: number;
  surface?: "default" | "dark";
}) {
  const isDarkSurface = surface === "dark";
  const categoryColor = isDarkSurface
    ? "text-[var(--dark-surface-accent)]"
    : "text-accent";

  return (
    <SpotlightCard
      spotlightColor={isDarkSurface ? "rgba(59, 130, 246, 0.14)" : "rgba(22, 82, 200, 0.1)"}
      className={cn(
        "relative flex h-full flex-col justify-between overflow-hidden card-padding",
        isDarkSurface &&
          "border-white/12 bg-[#11192B] text-[var(--dark-surface-ink)] hover:border-[#60A5FA]/45",
      )}
    >
      <div>
        <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
          <MaskReveal
            className={cn(
              "aspect-[16/9] rounded-xl border bg-muted",
              isDarkSurface ? "border-white/10" : "border-border",
            )}
          >
            <Image
              src={project.image}
              alt={`${project.name} showcase photograph`}
              fill
              quality={95}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="tv-photo-sharp object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </MaskReveal>
        </ViewTransition>

        <div className="mt-4">
          <span className={cn("block text-xs font-bold tracking-[0.16em] uppercase", categoryColor)}>
            0{index + 1} · Concept Project · {project.category}
          </span>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <h3 className="font-heading text-xl font-bold leading-[1.2] tracking-tight">
              <Link
                href={`/work/${project.slug}`}
                transitionTypes={["nav-forward"]}
                className="before:absolute before:inset-0 before:z-10 focus-visible:outline-none"
              >
                <span className="editorial-underline group-hover:after:origin-left group-hover:after:scale-x-100">
                  {project.name}
                </span>
              </Link>
            </h3>

            <span
              aria-hidden="true"
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                isDarkSurface
                  ? "border-white/20 text-[var(--dark-surface-ink)] group-hover:border-[#F8FAFC] group-hover:bg-[#F8FAFC] group-hover:text-[#060A14]"
                  : "border-border text-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
              )}
            >
              <AnimatedArrow className="size-3.5" />
            </span>
          </div>

          <p
            className={cn(
              "mt-3 text-base leading-[1.6]",
              isDarkSurface ? "text-[var(--dark-surface-muted)]" : "text-muted-foreground",
            )}
          >
            {project.summary}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto border-t pt-4 [scrollbar-width:none]",
          isDarkSurface ? "border-white/15" : "border-border/80",
        )}
      >
        {project.tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className={cn(
              "shrink-0 whitespace-nowrap",
              isDarkSurface && "border-white/10 bg-white/[0.07] text-[var(--dark-surface-muted)]",
            )}
          >
            {tag}
          </Badge>
        ))}
      </div>
    </SpotlightCard>
  );
}
