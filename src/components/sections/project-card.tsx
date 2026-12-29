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

const categoryAccents: Record<Project["category"], string> = {
  Web: "text-[#38BDF8]",
  Mobile: "text-[#A78BFA]",
  Design: "text-[#F472B6]",
  AI: "text-[#2DD4BF]",
  Cloud: "text-[#FBBF24]",
};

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
    ? categoryAccents[project.category]
    : "text-accent";

  return (
    <SpotlightCard
      spotlightColor={isDarkSurface ? "rgba(45, 212, 191, 0.14)" : "rgba(22, 82, 200, 0.1)"}
      className={cn(
        "flex h-full flex-col justify-between overflow-hidden card-padding",
        isDarkSurface && "border-white/12 bg-[#11192B] text-[#F8FAFC] hover:border-[#2DD4BF]/45",
      )}
    >
      <div>
        <Link
          href={`/work/${project.slug}`}
          transitionTypes={["nav-forward"]}
          aria-label={`View ${project.name} concept project`}
          className="block"
        >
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
        </Link>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-3">
            <span className={cn("text-xs font-bold tracking-[0.16em] uppercase", categoryColor)}>
              0{index + 1} · Concept Project · {project.category}
            </span>
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              aria-label={`Explore concept project ${project.name}`}
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors",
                isDarkSurface
                  ? "border-white/20 text-[#F8FAFC] group-hover:border-[#2DD4BF] group-hover:bg-[#2DD4BF] group-hover:text-[#070D19]"
                  : "border-border text-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
              )}
            >
              <AnimatedArrow className="size-3.5" />
            </Link>
          </div>

          <h3 className="mt-3 font-heading text-xl font-bold leading-[1.2] tracking-tight">
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="editorial-underline"
            >
              {project.name}
            </Link>
          </h3>

          <p
            className={cn(
              "mt-3 text-base leading-[1.6]",
              isDarkSurface ? "text-[#CBD5E1]" : "text-muted-foreground",
            )}
          >
            {project.summary}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "mt-6 flex flex-wrap gap-2 border-t pt-4",
          isDarkSurface ? "border-white/10" : "border-border/60",
        )}
      >
        {project.tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className={cn(
              "text-[11px]",
              isDarkSurface && "border-white/10 bg-white/[0.07] text-[#E2E8F0]",
            )}
          >
            {tag}
          </Badge>
        ))}
      </div>
    </SpotlightCard>
  );
}
