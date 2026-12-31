import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CurtainReveal } from "@/components/reveals/curtain-reveal";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        <CurtainReveal className="aspect-[16/10] rounded-2xl bg-muted">
          <Image
            src={project.image}
            alt=""
            fill
            quality={95}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 ease-(--ease-fluid) group-hover:scale-[1.04]"
          />
        </CurtainReveal>
      </ViewTransition>
      <div className="mt-5 flex items-start justify-between gap-6">
        <h2 className="heading-h3">
          <Link
            href={`/work/${project.slug}`}
            transitionTypes={["nav-forward"]}
            data-morph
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
  );
}
