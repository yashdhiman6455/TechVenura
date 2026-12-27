import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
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
  );
}
