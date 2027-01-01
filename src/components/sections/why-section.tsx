import { Compass, Droplets, Layers, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
import { GlowingEffect } from "@/components/premium/glowing-effect";
import { ScrollTextFill } from "@/components/premium/scroll-text-fill";
import { StackingCards } from "@/components/premium/stacking-cards";

const statement =
  "Always know where your project stands. Work directly with the people building your product, with clear milestones and honest advice.";

const principles = [
  {
    icon: Droplets,
    title: "Keep it simple",
    text: "We remove steps, screens and code that don't earn their place.",
  },
  {
    icon: Compass,
    title: "No surprises",
    text: "You see scope, progress and trade-offs before they become problems.",
  },
  {
    icon: Layers,
    title: "Built to grow",
    text: "Clean foundations make the next feature easier to add.",
  },
  {
    icon: ShieldCheck,
    title: "Quality from day one",
    text: "Speed, security and accessibility are part of the build.",
  },
];

export function WhySection() {
  return (
    <Section aria-labelledby="why-heading">
      <ScrollTextFill
        as="h2"
        id="why-heading"
        className="max-w-[24em] font-heading text-[clamp(1.5rem,1.1rem+1.75vw,2.5rem)] leading-[1.25] font-semibold tracking-[-0.022em]"
      >
        {statement}
      </ScrollTextFill>

      <div className="mt-[clamp(3rem,6vw,6rem)] grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="font-semibold text-accent">How we work</p>
            <p className="heading-h2 mt-3 max-w-[10em]">Four principles behind every build.</p>
          </div>
        </div>

        <StackingCards
          className="lg:col-span-8"
          cardClassName="rounded-3xl border border-border bg-card shadow-[0_30px_80px_-40px_rgba(6,10,20,0.35)]"
          items={principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="relative flex min-h-[17rem] rounded-[inherit] flex-col justify-between gap-10 card-padding sm:min-h-[19rem]">
                <GlowingEffect />
                <div className="flex items-start justify-between gap-6">
                  <span className="clay flex size-14 items-center justify-center text-accent">
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="bg-gradient-to-br from-(--strand-a) to-(--strand-b) bg-clip-text text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-bold tracking-[-0.04em] text-transparent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight font-semibold tracking-[-0.022em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-lead text-muted-foreground">{item.text}</p>
                </div>
              </div>
            );
          })}
        />
      </div>
    </Section>
  );
}
