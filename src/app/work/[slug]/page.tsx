import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { getProject, projects } from "@/data/projects";

type Props = PageProps<"/work/[slug]">;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };
  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
<<<<<<< Updated upstream
    <>
      <PageHeader eyebrow={`Case Study · ${project.category}`} title={project.name} description={project.summary} />
      <article className="container-page py-14 sm:py-20">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline"
=======
    <RouteViewTransition>
      <PageHeader title={project.name} description={project.summary} />
      <article className="container-page py-16 sm:py-24">
        <Link
          href="/work"
          transitionTypes={["nav-back"]}
          className="editorial-underline inline-flex items-center gap-2 text-sm font-medium text-foreground"
>>>>>>> Stashed changes
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All work
        </Link>

<<<<<<< Updated upstream
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-muted">
          <Image
            src={project.image}
            alt={`${project.name} placeholder visual`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <Badge>Overview</Badge>
            <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">The project</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{project.description}</p>
=======
        <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted shadow-[0_32px_90px_-38px_rgba(20,19,17,0.45)]">
            <Image
              src={project.image}
              alt={`${project.name} concept project image`}
              fill
              preload
              quality={95}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </ViewTransition>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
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
>>>>>>> Stashed changes
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="font-heading text-lg font-bold">Details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Category</dt>
                <dd className="font-semibold">{project.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Technologies</dt>
                <dd className="mt-1 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-border bg-card p-6 sm:p-10">
          <h2 className="font-heading text-2xl font-bold">Outcomes</h2>
          <ul className="mt-5 space-y-3">
            {project.results.map((result) => (
              <li key={result} className="text-sm text-muted-foreground">{result}</li>
            ))}
          </ul>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
