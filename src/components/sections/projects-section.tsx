import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import {
  AnimatedArrow,
  Reveal,
  ScrollCascadeDeck,
  ScrollCurtainGate,
  ScrollGlowBackdrop,
} from "@/components/shared/motion-primitives";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <Section
      tone="dark"
      bordered="both"
      container={false}
      className="overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
      />
      <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
      <ScrollGlowBackdrop variant="emerald" />

      <div className="container-page relative">
        <div className="section-header-gap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            tone="light"
            eyebrow="Featured Builds"
            title="Concept projects that show how we work"
            italicPhrase="how we work"
            description="Explore how we plan, design and build software for web, mobile, AI and cloud."
            className="max-w-2xl"
          />
          <Reveal y={18} delay={0.1} className="w-fit shrink-0">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-white/25 bg-white/[0.05] text-[#F8FAFC] hover:border-[#2DD4BF]/60 hover:bg-white/[0.1]"
            >
              <Link href="/work" transitionTypes={["nav-forward"]}>
                <span>View All Work</span>
                <AnimatedArrow className="size-3.5" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <ScrollCurtainGate>
          <div className="grid items-stretch grid-gap sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <ScrollCascadeDeck
                key={project.slug}
                column={index}
                className="h-full"
              >
                <ProjectCard project={project} index={index} surface="dark" />
              </ScrollCascadeDeck>
            ))}
          </div>
        </ScrollCurtainGate>
      </div>
    </Section>
  );
}
