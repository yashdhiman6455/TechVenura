import { Check, Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const principles = [
  {
    icon: Droplets,
    title: "Flow over friction",
    text: "Smooth experiences and streamlined processes, without unnecessary complexity.",
  },
  {
    icon: Compass,
    title: "Clarity first",
    text: "Clear goals, transparent communication, and decisions you can understand.",
  },
  {
    icon: Layers,
    title: "Built to last",
    text: "Clean architecture and thoughtful details that make future changes straightforward.",
  },
  {
    icon: ShieldCheck,
    title: "Quality by default",
    text: "Accessibility, performance, and security considered from the very beginning.",
  },
];

export function WhySection() {
  return (
    <section className="relative overflow-hidden bg-card/60 py-20 sm:py-28" aria-labelledby="why-heading">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Why TechVenura"
            title="Depth in the craft. Calm in the collaboration."
            description="Water shapes itself to the terrain while staying strong at its core. We bring that same adaptability to every engagement."
          />
          <ul className="mt-8 space-y-3">
            {[
              "Senior, hands-on engineering",
              "Design and development under one roof",
              "No invented claims—just clear deliverables",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium text-foreground/90">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-gsap-reveal
                className="rounded-3xl border border-border/80 bg-background p-6 shadow-[0_14px_40px_-28px_rgba(6,40,61,0.35)]"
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
    </section>
  );
}
