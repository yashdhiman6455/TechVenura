<<<<<<< Updated upstream
=======
"use client";

import * as React from "react";
import { ViewTransition } from "react";
>>>>>>> Stashed changes
import Link from "next/link";
import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeviceScene } from "@/components/scenes/device-scene";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
<<<<<<< Updated upstream
import { ServiceCard } from "@/components/sections/service-card";
import { Magnetic } from "@/components/shared/magnetic";
import {
  AnimatedArrow,
  Reveal,
  ScrollCascadeDeck,
  ScrollGlowBackdrop,
} from "@/components/shared/motion-primitives";
=======
import { serviceIcons } from "@/components/sections/service-card";
import { AnimatedArrow, Reveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { services } from "@/data/services";

export function ServicesSection() {
  const listRef = React.useRef<HTMLUListElement>(null);
  const [active, setActive] = React.useState(0);

  // The service crossing the reading line decides what the model becomes.
  React.useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-58% 0px -42% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
<<<<<<< Updated upstream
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
          <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#071923] via-[#0B2A38] to-[#113C4B] card-padding text-[var(--dark-surface-ink)] shadow-lg">
            <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
            <ScrollGlowBackdrop variant="emerald" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <p className="text-xs font-bold tracking-[0.16em] text-[var(--dark-surface-accent)] uppercase">
                  06 · Custom Scope
                </p>
                <span className="relative flex size-10 items-center justify-center rounded-xl border border-[#60A5FA]/35 bg-[#60A5FA]/15 text-[var(--dark-surface-accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-[#60A5FA]/45 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"
                  />
                  <Layers className="relative size-4.5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold leading-[1.2] tracking-tight text-balance sm:text-xl">
                Need more than one <span className="text-[var(--dark-surface-accent)]">service?</span>
              </h3>
              <p className="mt-4 text-base leading-[1.6] text-[var(--dark-surface-muted)]">
                We&apos;ll bring everything together in one clear plan built around your goals.
              </p>
            </div>
            <div className="relative mt-6 border-t border-white/15 pt-3">
              <Magnetic strength={0.14}>
                <Button asChild variant="inverse" size="sm">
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
=======
    <Section id="services" tone="muted" className="scroll-mt-20" aria-labelledby="services-heading">
      <SectionHeading
        split
        id="services-heading"
        title="Web, app, AI and cloud development services"
        description="Strategy, design, engineering and cloud are handled by one team, so nothing gets lost along the way."
        className="section-header-gap"
      />

      <div className="grid gap-x-16 lg:grid-cols-12">
        <div className="sticky top-16 z-10 -mx-(--container-px) bg-muted lg:static lg:order-2 lg:col-span-6 lg:mx-0 lg:bg-transparent">
          <div className="h-56 sm:h-72 lg:sticky lg:top-24 lg:h-[min(34rem,74svh)]">
            <DeviceScene active={active} className="size-full" />
          </div>
        </div>

        <ul ref={listRef} className="border-t border-border lg:col-span-6">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.slug];
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  transitionTypes={["nav-forward"]}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActive(index);
                  }}
                  onFocus={() => setActive(index)}
                  className="group relative flex items-start gap-5 border-b border-border py-7 lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    data-active={active === index}
                    className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-to-r from-(--strand-a) to-(--strand-b) transition-transform duration-700 ease-(--ease-fluid) data-[active=true]:scale-x-100"
                  />
                  <ViewTransition name={`service-badge-${service.slug}`} share="morph" default="none">
                    <span className="clay flex size-12 shrink-0 items-center justify-center text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </ViewTransition>
                  <span className="min-w-0 flex-1">
                    <h3 className="widen text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-tight font-semibold tracking-[-0.02em]">
                      {service.title}
                    </h3>
                    <span className="mt-2 block max-w-md text-muted-foreground">{service.short}</span>
                  </span>
                  <span className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:flex">
                    <AnimatedArrow className="size-5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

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
>>>>>>> Stashed changes
    </Section>
  );
}
