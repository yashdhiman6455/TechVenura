import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
<<<<<<< Updated upstream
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
=======
import { TeamBuild } from "@/components/heroes/team-build";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CurtainReveal } from "@/components/reveals/curtain-reveal";
import { ValueStack } from "@/components/sections/value-stack";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
const values = [
  { icon: Droplets, title: "Simplicity", text: "We remove extra steps and clutter so software stays easy to use." },
  { icon: Compass, title: "Honesty", text: "Clear estimates, regular updates and straight answers at every milestone." },
  { icon: Layers, title: "Longevity", text: "Clean codebases structured so future updates stay fast and affordable." },
  { icon: ShieldCheck, title: "Accountability", text: "Security, accessibility and speed checked thoroughly before every release." },
];

=======
>>>>>>> Stashed changes
export default function AboutPage() {
  return (
    <RouteViewTransition>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="About Us"
=======
>>>>>>> Stashed changes
        title="One team for your entire software project"
        description="We help businesses turn product goals into dependable websites, apps, AI workflows and cloud systems."
        visual={<TeamBuild />}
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

            <CurtainReveal className="lg:col-span-7 aspect-[16/10] rounded-2xl bg-muted">
              <Image
                src="/images/editorial/studio-lounge.jpg"
                alt="TechVenura minimalist engineering studio interior"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="tv-photo-sharp object-cover"
              />
            </CurtainReveal>
        </div>

        <div className="mt-20 lg:mt-28">
          <Reveal>
<<<<<<< Updated upstream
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
        </div>
      </section>
      <CtaSection />
=======
            <h2 className="heading-h2">Our values</h2>
          </Reveal>
          <ValueStack />
        </div>
        </div>
      </section>
      <CtaSection
        title="Like the way we work?"
        text="Tell us about your project and meet the people who would build it."
      />
>>>>>>> Stashed changes
    </RouteViewTransition>
  );
}
