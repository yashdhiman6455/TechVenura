import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Cloud,
  Globe,
  PenTool,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
<<<<<<< Updated upstream
=======
import { ServiceVisual } from "@/components/heroes/service-visual";
>>>>>>> Stashed changes
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";
import { getService, services } from "@/data/services";
import { siteConfig } from "@/data/site";

type Props = PageProps<"/services/[slug]">;

const icons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "mobile-apps": Smartphone,
  "ui-ux-design": PenTool,
  "ai-and-automation": Sparkles,
  "cloud-and-devops": Cloud,
};

<<<<<<< Updated upstream
=======
// Every page here is built ahead of time, so there is nothing to stream in.
export const instant = false;

>>>>>>> Stashed changes
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = icons[service.slug] ?? Globe;
  const others = services.filter((item) => item.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <RouteViewTransition>
<<<<<<< Updated upstream
        <PageHeader eyebrow="Service" title={service.pageHeadline} description={service.description} />
      <section className="container-page py-16 sm:py-20">
=======
        <PageHeader
          title={service.pageHeadline}
          description={service.description}
          visual={<div aria-hidden="true"><ServiceVisual slug={service.slug} /></div>}
        />
      <section className="container-page py-16 sm:py-24">
>>>>>>> Stashed changes
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/services"
            transitionTypes={["nav-back"]}
            className="editorial-underline inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-foreground uppercase"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" /> All Services
          </Link>

          <ViewTransition name={`service-badge-${service.slug}`} share="morph" default="none">
            <span className="clay flex size-11 items-center justify-center text-accent">
              <Icon className="size-4" aria-hidden="true" />
            </span>
          </ViewTransition>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="editorial-kicker text-accent">What Is Included</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Built for clear business value
            </h2>
            <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <StaggerItem key={item}>
<<<<<<< Updated upstream
                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm font-medium">
=======
                  <div className="flex items-start gap-3 glass rounded-2xl p-5 text-sm font-medium">
>>>>>>> Stashed changes
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {item}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-accent/35 bg-[#06101E] p-8 text-[#F8FAFC] sm:p-10 dark:bg-[#0B1728]">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#60A5FA] uppercase">
                Business Outcomes
              </p>
              <ul className="mt-6 divide-y divide-white/12">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-4 text-sm leading-relaxed text-[#F8FAFC]/85">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 bg-[#F8FAFC] text-[#06101E] hover:bg-[#E2E8F0]">
                <Link href="/contact" transitionTypes={["nav-forward"]}>
                  Start a Project <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-20 border-t border-border pt-12">
            <p className="editorial-kicker text-accent">More Services</p>
            <h2 className="mt-2 font-heading text-2xl font-bold">Other services</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-foreground/40 hover:bg-secondary"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
<<<<<<< Updated upstream
      <CtaSection />
=======
      <CtaSection
        title={`Need help with ${service.title === "UI/UX Design" ? "UI/UX design" : service.title.replace(/^(Web|Mobile) (\w)/, (_, a, b) => `${a.toLowerCase()} ${b.toLowerCase()}`)}?`}
        text="Tell us what you want to build or improve, and we'll suggest the simplest way to get there."
      />
>>>>>>> Stashed changes
      </RouteViewTransition>
    </>
  );
}
