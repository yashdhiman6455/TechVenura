<<<<<<< Updated upstream
"use client";

=======
import { ViewTransition } from "react";
>>>>>>> Stashed changes
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
<<<<<<< Updated upstream
import { Card, CardContent } from "@/components/ui/card";
=======
import { MaskReveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
<<<<<<< Updated upstream
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.22 }}>
      <Card className="group h-full overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={project.image}
            alt={`${project.name} placeholder visual`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <Badge className="absolute top-4 left-4 bg-ocean/80 text-foam backdrop-blur-sm">
            {project.category}
          </Badge>
        </div>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-xl font-bold">{project.name}</h3>
            <Link
              href={`/work/${project.slug}`}
              aria-label={`Read case study for ${project.name}`}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[11px]">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
=======
    <article className="group relative">
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        <MaskReveal className="aspect-[16/10] rounded-2xl bg-muted">
          <Image
            src={project.image}
            alt=""
            fill
            quality={95}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 ease-(--ease-fluid) group-hover:scale-[1.04]"
          />
        </MaskReveal>
      </ViewTransition>
      <div className="mt-5 flex items-start justify-between gap-6">
        <h2 className="heading-h3">
          <Link
            href={`/work/${project.slug}`}
            transitionTypes={["nav-forward"]}
            className="after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.name}
          </Link>
        </h2>
        <span className="pt-0.5 font-medium text-accent">{project.category}</span>
      </div>
      <p className="mt-2 max-w-lg text-muted-foreground">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
    </article>
>>>>>>> Stashed changes
  );
}
