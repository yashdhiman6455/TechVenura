<<<<<<< Updated upstream
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
=======
import { ViewTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { serviceIcons } from "@/components/sections/service-card";
import { AnimatedArrow, Reveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { services } from "@/data/services";

export function ServicesSection() {
  return (
<<<<<<< Updated upstream
    <section className="py-20 sm:py-28" aria-labelledby="services-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title="Everything you need to move forward"
          description="Focused capabilities that work together—from first sketch to reliable production systems."
          className="mb-12 max-w-2xl"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
          <div className="flex flex-col justify-between rounded-3xl border border-blue/25 bg-gradient-to-br from-ocean to-blue p-6 text-foam sm:p-8">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-aqua">Not sure where to start?</p>
              <h3 className="mt-4 font-heading text-2xl font-bold text-balance">
                Let&apos;s shape the right solution together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foam/80">
                Tell us what you&apos;re building and we&apos;ll map out a clear, practical path.
              </p>
            </div>
            <a
              href="/contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-foam px-5 py-2.5 text-sm font-semibold text-ocean transition-transform hover:translate-x-0.5"
            >
              Talk to us
            </a>
          </div>
        </div>
      </div>
    </section>
=======
    <Section id="services" tone="muted" className="scroll-mt-20" aria-labelledby="services-heading">
      <SectionHeading
        id="services-heading"
        title="Web, app, AI and cloud development services"
        description="Strategy, design, engineering and cloud are handled by one team, so nothing gets lost along the way."
        className="section-header-gap"
      />

      <ul className="border-t border-border">
        {services.map((service) => {
          const Icon = serviceIcons[service.slug];
          return (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                transitionTypes={["nav-forward"]}
                className="group relative grid items-center gap-x-8 gap-y-2 border-b border-border py-6 lg:grid-cols-[1.45fr_1fr_auto]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-to-r from-(--strand-a) to-(--strand-b) transition-transform duration-700 ease-(--ease-fluid) group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="flex items-center gap-5">
                  <ViewTransition name={`service-badge-${service.slug}`} share="morph" default="none">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </ViewTransition>
                  <h3 className="widen text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-tight font-semibold tracking-[-0.02em] sm:whitespace-nowrap">
                    {service.title}
                  </h3>
                </span>
                <p className="max-w-md text-muted-foreground">{service.short}</p>
                <span className="hidden size-12 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground lg:flex">
                  <AnimatedArrow className="size-5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Reveal className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-lead">
          <strong className="font-semibold">Need more than one service?</strong>{" "}
          <span className="text-muted-foreground">
            We&apos;ll bring everything together in one clear plan built around your goals.
          </span>
        </p>
        <Button asChild variant="outline" className="w-fit shrink-0">
          <Link href="/services" transitionTypes={["nav-forward"]}>
            <span>Explore services</span>
            <AnimatedArrow />
          </Link>
        </Button>
      </Reveal>
    </Section>
>>>>>>> Stashed changes
  );
}
