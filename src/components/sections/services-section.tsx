import Link from "next/link";
import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { Magnetic } from "@/components/shared/magnetic";
import {
  AnimatedArrow,
  Reveal,
  ScrollCascadeDeck,
  ScrollGlowBackdrop,
} from "@/components/shared/motion-primitives";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <Section
      id="services"
      className="scroll-mt-20"
      aria-labelledby="services-heading"
    >
      <div className="section-header-gap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Web, app, AI and cloud development services"
          italicPhrase="development services"
          description="Strategy, design, engineering and cloud are handled by one team, so nothing gets lost along the way."
          className="max-w-2xl"
        />
        <Reveal y={18} delay={0.1} className="w-fit shrink-0">
          <Button asChild variant="outline" size="sm">
            <Link href="/services" transitionTypes={["nav-forward"]}>
              <span>Explore Services</span>
              <AnimatedArrow className="size-3.5" />
            </Link>
          </Button>
        </Reveal>
      </div>

      <div className="grid items-stretch grid-gap sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ScrollCascadeDeck
            key={service.slug}
            column={index % 3}
            className="h-full"
          >
            <ServiceCard service={service} index={index} />
          </ScrollCascadeDeck>
        ))}
        <ScrollCascadeDeck column={2} className="h-full">
          <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#071923] via-[#0B2A38] to-[#113C4B] card-padding text-[#F8FAFC] shadow-lg">
            <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
            <ScrollGlowBackdrop variant="emerald" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <p className="text-xs font-bold tracking-[0.16em] text-[#2DD4BF] uppercase">
                  06 · Custom Scope
                </p>
                <span className="relative flex size-10 items-center justify-center rounded-xl border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 text-[#5EEAD4] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-[#2DD4BF]/45 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"
                  />
                  <Layers className="relative size-4.5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold leading-[1.2] tracking-tight text-balance sm:text-xl">
                Need more than one <span className="text-[#5EEAD4]">service?</span>
              </h3>
              <p className="mt-4 text-base leading-[1.6] text-[#CBD5E1]">
                We&apos;ll bring everything together in one clear plan built around your goals.
              </p>
            </div>
            <div className="relative mt-6 border-t border-white/15 pt-3">
              <Magnetic strength={0.14}>
                <Button
                  asChild
                  size="sm"
                  className="bg-[#F8FAFC] text-[#071923] hover:bg-[#E2E8F0]"
                >
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a Project</span>
                    <AnimatedArrow className="size-3.5" />
                  </Link>
                </Button>
              </Magnetic>
            </div>
          </div>
        </ScrollCascadeDeck>
      </div>
    </Section>
  );
}
