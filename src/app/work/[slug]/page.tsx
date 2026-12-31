import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ProjectHero } from "@/components/heroes/project-hero";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/shared/motion-primitives";
import { getProject, projects } from "@/data/projects";

type Props = PageProps<"/work/[slug]">;

// Every page here is built ahead of time, so there is nothing to stream in.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  const title = `${project.name} | Concept Project`;
  return {
    title,
    description: project.metaDescription,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} | TechVenura`,
      description: project.metaDescription,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <RouteViewTransition>
      <ProjectHero project={project} />
      <article className="container-page py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 className="mt-3 heading-h2">
              Concept brief
            </h2>
            <p className="mt-5 text-base leading-[1.8] text-muted-foreground">{project.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="editorial-kicker text-accent">Project Scope</h3>
              <dl className="mt-6 space-y-5 text-sm">
                <div className="border-b border-border pb-4">
                  <dt className="editorial-kicker">Category</dt>
                  <dd className="mt-1.5 font-heading text-xl font-medium">{project.category}</dd>
                </div>
                <div>
                  <dt className="editorial-kicker">Tools Used</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 rounded-2xl border border-border bg-card p-7 sm:p-10">
            <h2 className="mt-2 font-heading text-2xl font-semibold">Concept goals</h2>
            <ul className="mt-6 divide-y divide-border">
              {project.results.map((result) => (
                <li key={result} className="py-3.5 text-sm text-muted-foreground">{result}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </article>
      <CtaSection
        title="Planning something similar?"
        text="Tell us what you have in mind and we'll map out how to build it."
      />
    </RouteViewTransition>
  );
}
