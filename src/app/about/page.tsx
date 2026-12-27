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
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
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
