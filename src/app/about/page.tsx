import type { Metadata } from "next";
import Image from "next/image";
import { Droplets, Compass, Layers, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CtaSection } from "@/components/sections/cta-section";
import {
  MaskReveal,
  Reveal,
  ScrollApertureReveal,
  ScrollParallax,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { team } from "@/data/team";

const aboutTitle = "About Our Software Development Team | TechVenura";
const aboutDescription =
  "Meet the senior team behind TechVenura. Direct collaboration, clear milestones and dependable software built to grow with your business.";

export const metadata: Metadata = {
  title: { absolute: aboutTitle },
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: aboutTitle,
    description: aboutDescription,
    url: "/about",
  },
};

const values = [
  { icon: Droplets, title: "Simplicity", text: "We remove extra steps and clutter so software stays easy to use." },
  { icon: Compass, title: "Honesty", text: "Clear estimates, regular updates and straight answers at every milestone." },
  { icon: Layers, title: "Longevity", text: "Clean codebases structured so future updates stay fast and affordable." },
  { icon: ShieldCheck, title: "Accountability", text: "Security, accessibility and speed checked thoroughly before every release." },
];

export default function AboutPage() {
  return (
    <RouteViewTransition>
      <PageHeader
        eyebrow="About Us"
        title="One team for your entire software project"
        description="We help businesses turn product goals into dependable websites, apps, AI workflows and cloud systems."
      />

      <section className="relative overflow-x-clip py-10 sm:py-12">
        <div className="container-page relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal y={20} className="lg:col-span-5">
            <p className="editorial-kicker">How We Started</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Built through <span className="gradient-text">direct</span> collaboration.
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-muted-foreground sm:text-base">
              Many software projects stall because of disconnected agencies, unclear scope and
              features that miss real business needs.
            </p>
            <p className="mt-3.5 text-sm leading-[1.7] text-muted-foreground sm:text-base">
              At TechVenura, strategy, design and engineering work as one team. You speak directly
              with the builders, test weekly previews and ship software your business can rely on.
            </p>
          </Reveal>

          <ScrollApertureReveal className="lg:col-span-7">
            <MaskReveal className="aspect-[16/10] rounded-2xl border border-border bg-muted shadow-sm">
              <Image
                src="/images/editorial/studio-lounge.jpg"
                alt="TechVenura minimalist engineering studio interior"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="tv-photo-sharp object-cover"
              />
            </MaskReveal>
          </ScrollApertureReveal>
        </div>

        <div className="mt-12 border-t border-border pt-10">
          <Reveal>
            <p className="editorial-kicker text-accent">How We Work</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Our values
            </h2>
          </Reveal>
          <StaggerGroup className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollParallax
                  key={item.title}
                  offset={idx % 2 === 1 ? 18 : 8}
                  className="h-full"
                >
                  <StaggerItem className="h-full">
                    <SpotlightCard className="flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/60 text-accent">
                          <Icon className="size-4.5" aria-hidden="true" />
                        </span>
                        <span className="editorial-kicker">0{idx + 1}</span>
                      </div>
                      <div className="mt-6">
                        <h3 className="font-heading text-lg font-bold sm:text-xl">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-[1.65] text-muted-foreground">{item.text}</p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                </ScrollParallax>
              );
            })}
          </StaggerGroup>
        </div>

        <div className="mt-12 border-t border-border pt-10">
          <Reveal>
            <p className="editorial-kicker text-accent">Leadership</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              The people leading your project
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground">
              Senior specialists guide your project from planning to launch.
            </p>
          </Reveal>
          <StaggerGroup className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <ScrollParallax
                key={`${member.name}-${index}`}
                offset={index % 3 === 1 ? 20 : 10}
                className="h-full"
              >
                <StaggerItem className="h-full">
                  <SpotlightCard className="h-full p-5">
                    <MaskReveal className="aspect-[4/5] rounded-xl border border-border bg-muted">
                      <Image
                        src={member.image}
                        alt={`${member.name} portrait`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </MaskReveal>
                    <h3 className="mt-4 font-heading text-lg font-bold sm:text-xl">{member.name}</h3>
                    <p className="mt-1 text-xs font-semibold tracking-wider text-accent uppercase">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm leading-[1.65] text-muted-foreground">{member.bio}</p>
                  </SpotlightCard>
                </StaggerItem>
              </ScrollParallax>
            ))}
          </StaggerGroup>
        </div>
        </div>
      </section>
      <CtaSection />
    </RouteViewTransition>
  );
}
