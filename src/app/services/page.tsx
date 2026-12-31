import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { PageHeader } from "@/components/shared/page-header";
import { PhotoCluster } from "@/components/sections/photo-cluster";
import { ServiceCard } from "@/components/sections/service-card";
import { CtaSection } from "@/components/sections/cta-section";
import {
  AnimatedArrow,
  Reveal,
  ScrollCascadeDeck,
} from "@/components/shared/motion-primitives";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const servicesTitle = "Software Development Services | TechVenura";
const servicesDescription =
  "Software development services from one dedicated team, covering strategy, UI/UX design, web and mobile apps, AI and cloud support.";

export const metadata: Metadata = {
  title: { absolute: servicesTitle },
  description: servicesDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    title: servicesTitle,
    description: servicesDescription,
    url: "/services",
  },
};

export default function ServicesPage() {
  const serviceCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TechVenura Software Development Services",
    description: servicesDescription,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        url: `${siteConfig.url}/services/${service.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceCatalogJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <RouteViewTransition>
        <PageHeader
          title="Software development services built around your business"
          description="Get strategy, design, engineering and cloud support from one dedicated team."
          visual={<PhotoCluster />}
        />
        <section className="relative overflow-x-clip section-padding">
          <div className="container-page relative">
            <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <ScrollCascadeDeck
                  key={service.slug}
                  column={index % 3}
                  className="h-full"
                >
                  <ServiceCard service={service} />
                </ScrollCascadeDeck>
              ))}
              <Reveal className="h-full">
                <div className="flex h-full flex-col items-start justify-between gap-8 rounded-2xl bg-primary card-padding text-primary-foreground">
                  <div>
                    <h2 className="heading-h3">Need more than one service?</h2>
                    <p className="mt-3 opacity-80">
                      We&apos;ll bring everything together in one clear plan built around your goals.
                    </p>
                  </div>
                  <Magnetic>
                  <Button asChild className="bg-background text-foreground">
                    <Link href="/contact" transitionTypes={["nav-forward"]}>
                      <span>Start a project</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                  </Magnetic>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        <CtaSection
        title="Not sure which service you need?"
        text="Describe the problem in your own words and we'll recommend the right mix."
      />
      </RouteViewTransition>
    </>
  );
}
