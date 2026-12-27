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
    <>
      <PageHeader eyebrow={`Case Study · ${project.category}`} title={project.name} description={project.summary} />
      <article className="container-page py-14 sm:py-20">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All work
        </Link>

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
