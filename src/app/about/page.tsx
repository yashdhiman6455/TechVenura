import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import { TeamBuild } from "@/components/heroes/team-build";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CurtainReveal } from "@/components/reveals/curtain-reveal";
import { ValueStack } from "@/components/sections/value-stack";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/shared/motion-primitives";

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

export default function AboutPage() {
  return (
    <RouteViewTransition>
      <PageHeader
        title="One team for your entire software project"
        description="We help businesses turn product goals into dependable websites, apps, AI workflows and cloud systems."
        visual={<TeamBuild />}
      />

      <section className="relative overflow-x-clip section-padding">
        <div className="container-page relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal y={20} className="lg:col-span-5">
            <h2 className="mt-2 heading-h2">
              Built through direct collaboration.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Many software projects stall because of disconnected agencies, unclear scope and
              features that miss real business needs.
            </p>
            <p className="mt-3.5 text-muted-foreground">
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
                className="object-cover"
              />
            </CurtainReveal>
        </div>

        <div className="mt-20 lg:mt-28">
          <Reveal>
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
    </RouteViewTransition>
  );
}
