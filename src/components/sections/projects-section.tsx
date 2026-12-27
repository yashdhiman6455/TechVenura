import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section className="bg-card/50 py-20 sm:py-28" aria-labelledby="projects-heading">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Platforms built to flow"
            description="Placeholder case studies—replace them with your real work in src/data/projects.ts."
            className="max-w-2xl"
          />
          <Button asChild variant="outline" className="w-fit">
            <Link href="/work">
              All projects <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
