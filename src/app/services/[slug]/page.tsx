import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { getService, services } from "@/data/services";
import { siteConfig } from "@/data/site";

type Props = PageProps<"/services/[slug]">;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHeader eyebrow="Service" title={service.title} description={service.description} />
      <section className="container-page py-16 sm:py-20">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All services
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Badge>What you get</Badge>
            <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
              Built around clear outcomes
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-ocean to-blue p-7 text-foam sm:p-9">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-aqua">Outcomes</p>
            <ul className="mt-5 space-y-4">
              {service.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foam/90">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-cyan" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 bg-foam text-ocean hover:bg-white">
              <Link href="/contact">
                Start a conversation <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-2xl font-bold">Explore other services</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
