import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ServiceCard } from "@/components/sections/service-card";
import { CtaSection } from "@/components/sections/cta-section";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TechVenura services: web development, mobile apps, UI/UX design, AI and automation, and cloud and DevOps.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Focused capabilities, one flowing team."
        description="From first idea to long-term operation, we bring design and engineering together to build software that holds up in the real world."
      />
<<<<<<< Updated upstream
      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-10">
          <h2 className="font-heading text-2xl font-bold">A tailored combination?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Most products blend several disciplines. We&apos;ll help you choose the right scope and
            sequence without overbuilding.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Discuss your project <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CtaSection />
=======
      <RouteViewTransition>
        <PageHeader
          title="Software development services built around your business"
          description="Get strategy, design, engineering and cloud support from one dedicated team."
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
                  <Button asChild className="bg-background text-foreground">
                    <Link href="/contact" transitionTypes={["nav-forward"]}>
                      <span>Start a project</span>
                      <AnimatedArrow />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        <CtaSection />
      </RouteViewTransition>
>>>>>>> Stashed changes
    </>
  );
}
