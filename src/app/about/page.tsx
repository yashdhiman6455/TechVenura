import type { Metadata } from "next";
import Image from "next/image";
import { Droplets, Compass, Layers, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { CtaSection } from "@/components/sections/cta-section";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet TechVenura: our story, the values behind our work, and the people building with you.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Droplets, title: "Flow", text: "We remove friction from products and processes so good ideas move naturally." },
  { icon: Compass, title: "Clarity", text: "Honest communication and clear decisions keep everyone aligned." },
  { icon: Layers, title: "Depth", text: "We look beneath the surface to build foundations that hold up over time." },
  { icon: ShieldCheck, title: "Trust", text: "Reliable delivery, secure engineering, and respect for your goals." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="About TechVenura"
        title="Clarity, depth, and a steady current."
        description="TechVenura is a software agency built around one idea: great technology should feel effortless."
      />

      <section className="container-page py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Our story</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              We started TechVenura to give ambitious teams a calmer way to build software. Too many
              projects get slowed by unclear scope, fragile architecture, or design that looks good
              only in a demo.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Like water, we adapt to the shape of each challenge while staying true to core
              principles: clear thinking, careful craft, and dependable delivery. Design and
              engineering work side by side from day one, so what you approve is what you ship.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-muted">
            <Image
              src="/placeholders/project-3.svg"
              alt="Abstract water-themed placeholder illustration"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Our values</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => {
=======
        title="One team for your entire software project"
        description="We help businesses turn product goals into dependable websites, apps, AI workflows and cloud systems."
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

          <ScrollApertureReveal className="lg:col-span-7">
            <MaskReveal className="aspect-[16/10] rounded-2xl border border-border bg-muted shadow-sm">
              <Image
                src="/images/editorial/studio-lounge.jpg"
                alt="TechVenura minimalist engineering studio interior"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </MaskReveal>
          </ScrollApertureReveal>
        </div>

        <div className="mt-12 border-t border-border pt-10">
          <Reveal>
            <h2 className="mt-2 heading-h2">
              Our values
            </h2>
          </Reveal>
          <StaggerGroup className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, idx) => {
>>>>>>> Stashed changes
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-6"
                >
<<<<<<< Updated upstream
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
=======
                  <StaggerItem className="h-full">
                    <SpotlightCard className="flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/60 text-accent">
                          <Icon className="size-4.5" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="mt-6">
                        <h3 className="font-heading text-lg font-semibold sm:text-xl">{item.title}</h3>
                        <p className="mt-1.5 text-base leading-[1.6] text-muted-foreground">{item.text}</p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                </ScrollParallax>
>>>>>>> Stashed changes
              );
            })}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Our team</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Placeholder profiles—replace them with real team members in src/data/team.ts.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <div key={`${member.name}-${index}`} className="rounded-3xl border border-border bg-card p-6">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={member.image}
                    alt={`${member.name} placeholder portrait`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold">{member.name}</h3>
                <p className="text-sm font-semibold text-primary">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
