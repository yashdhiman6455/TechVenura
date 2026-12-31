"use client";

import * as React from "react";
import { ViewTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DeviceScene } from "@/components/scenes/device-scene";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { serviceIcons } from "@/components/sections/service-card";
import { AnimatedArrow, Reveal } from "@/components/shared/motion-primitives";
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
    <Section id="services" tone="muted" className="scroll-mt-20" aria-labelledby="services-heading">
      <SectionHeading
        split
        id="services-heading"
        title="Web, app, AI and cloud development services"
        description="Strategy, design, engineering and cloud are handled by one team, so nothing gets lost along the way."
        className="section-header-gap"
      />

      <div className="grid gap-x-16 lg:grid-cols-12">
        <div className="sticky top-16 z-10 [@media(max-height:32rem)]:static -mx-(--container-px) bg-muted lg:static lg:order-2 lg:col-span-6 lg:mx-0 lg:bg-transparent">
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
    </Section>
  );
}
