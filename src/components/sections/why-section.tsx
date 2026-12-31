"use client";

import { Check, Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
<<<<<<< Updated upstream
import { SectionHeading } from "@/components/shared/section-heading";
import {
  ScrollCascadeDeck,
  ScrollOrbitalRings,
  ScrollParallax,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";
=======
import { StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";

const statement =
  "Always know where your project stands. Work directly with the people building your product, with clear milestones and honest advice.";
>>>>>>> Stashed changes

const principles = [
  {
    number: "01",
    icon: Droplets,
<<<<<<< Updated upstream
    badgeClass: "bg-[#2563EB]/12 border-[#2563EB]/30 text-[#1D4ED8] dark:text-[#60A5FA]",
    spotlight: "rgba(37, 99, 235, 0.11)",
=======
>>>>>>> Stashed changes
    title: "Keep it simple",
    text: "We remove steps, screens and code that don't earn their place.",
  },
  {
    number: "02",
    icon: Compass,
    badgeClass: "bg-[#7C3AED]/12 border-[#7C3AED]/30 text-[#7C3AED] dark:text-[#A78BFA]",
    spotlight: "rgba(124, 58, 237, 0.11)",
    title: "No surprises",
    text: "You see scope, progress and trade-offs before they become problems.",
  },
  {
    number: "03",
    icon: Layers,
    badgeClass: "bg-[#0D9488]/12 border-[#0D9488]/30 text-[#0D9488] dark:text-[#2DD4BF]",
    spotlight: "rgba(13, 148, 136, 0.11)",
    title: "Built to grow",
    text: "Clean foundations make the next feature easier to add.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    badgeClass: "bg-[#D97706]/12 border-[#D97706]/30 text-[#D97706] dark:text-[#FBBF24]",
    spotlight: "rgba(217, 119, 6, 0.11)",
    title: "Quality from day one",
    text: "Speed, security and accessibility are part of the build.",
  },
];

export function WhySection() {
  return (
<<<<<<< Updated upstream
    <Section
      tone="stone"
      bordered="both"
      container={false}
      className="overflow-hidden"
      aria-labelledby="why-heading"
    >
      <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
      <ScrollOrbitalRings tone="violet" size="lg" position="right" className="opacity-70" />

      <div className="container-page relative grid items-stretch grid-gap lg:grid-cols-12">
        <ScrollParallax offset={32} className="flex flex-col lg:col-span-5 lg:h-full">
          <SectionHeading
            eyebrow="Why Work With Us"
            title="Always know where your project stands."
            italicPhrase="project stands."
            description="Work directly with the people building your product, with clear milestones and honest advice."
          />

          <div className="mt-6 lg:mt-auto lg:pt-6">
            <StaggerGroup
              className="divide-y divide-border border-y border-border"
              stagger={0.06}
            >
              {[
                "Direct access to senior builders",
                "Design and engineering in one team",
                "Clear deliverables at every stage",
              ].map((item) => (
                <StaggerItem key={item}>
                  <div className="flex min-h-11 items-center gap-3 py-3 text-base leading-[1.6] font-medium text-foreground">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#0D9488]/35 bg-[#0D9488]/10 text-[#0D9488] dark:text-[#2DD4BF]">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </ScrollParallax>

        <div className="grid items-stretch grid-gap sm:grid-cols-2 lg:col-span-7 lg:h-full">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollCascadeDeck
                key={item.title}
                column={idx % 2 === 0 ? 0 : 2}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={item.spotlight}
                  className="flex h-full flex-col justify-between card-padding transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "relative flex size-10 items-center justify-center rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6",
                        item.badgeClass,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-current opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-65"
                      />
                      <Icon
                        className="relative size-4.5 transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-xs font-bold tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground">
                      {item.number}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-heading text-lg font-bold tracking-tight sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.6] text-muted-foreground">{item.text}</p>
                  </div>
                </SpotlightCard>
              </ScrollCascadeDeck>
            );
          })}
        </div>
      </div>
=======
    <Section aria-labelledby="why-heading">
      <h2
        id="why-heading"
        ref={ref}
        aria-label={statement}
        className="max-w-[24em] font-heading text-[clamp(1.5rem,1.1rem+1.75vw,2.5rem)] leading-[1.25] font-semibold tracking-[-0.022em] [text-wrap:wrap]"
      >
        <span aria-hidden="true">
          {reduceMotion
            ? statement
            : words.map((word, index) => (
                <LitWord
                  key={index}
                  word={word}
                  range={[index / words.length, Math.min(1, (index + 2.5) / words.length)]}
                  progress={scrollYProgress}
                />
              ))}
        </span>
      </h2>

      <StaggerGroup className="mt-[clamp(3rem,5vw,5rem)] grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <StaggerItem key={item.title}>
              <span className="clay flex size-14 items-center justify-center text-accent">
                <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="heading-h3 mt-5">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
>>>>>>> Stashed changes
    </Section>
  );
}
