"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { GlowingEffect } from "@/components/premium/glowing-effect";
import { AnimatedArrow, KineticText, Reveal } from "@/components/shared/motion-primitives";
import { siteConfig } from "@/data/site";

const steps = [
  { title: "You send your idea", text: "A few lines are enough. No technical detail needed." },
  { title: "We reply within one business day", text: "With questions, honest advice and a first view of the scope." },
  { title: "You get a clear plan", text: "Timeline, priorities and cost, before any work begins." },
];

type CtaSectionProps = { title?: string; text?: string };

/** Each page passes its own words, so the closing section never reads as a repeat. */
export function CtaSection({
  title = "Have a project in mind? Let's talk.",
  text = "Share your idea and we'll suggest a practical way to get started.",
}: CtaSectionProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="dark relative overflow-hidden bg-background text-foreground"
    >
      {/* Rings spread from where a drop has landed. */}
      <div aria-hidden="true" className="ripples">
        {[0, 1, 2, 3, 4].map((ring) => (
          <i key={ring} style={{ animationDelay: `${ring * -1.8}s` }} />
        ))}
      </div>

      <div className="container-page section-padding relative grid gap-x-16 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <KineticText
            id="cta-heading"
            as="h2"
            mode="inView"
            text={title}
            className="heading-page max-w-[13em]"
          />
          <Reveal>
            <p className="mt-5 max-w-lg text-lead text-muted-foreground">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.14} className="max-[27rem]:w-full">
                <Button asChild size="lg" className="max-[27rem]:w-full">
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a project</span>
                    <AnimatedArrow className="size-5" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic strength={0.12} className="max-[27rem]:w-full">
                <Button asChild variant="outline" size="lg" className="max-[27rem]:w-full">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail className="size-5" aria-hidden="true" />
                    <span>Email us</span>
                  </a>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="relative rounded-3xl">
          <GlowingEffect proximity={120} spread={46} width={2} />
          <ol className="glass rounded-3xl px-6 sm:px-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-b border-border py-6 last:border-b-0">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-current-line/60 text-sm font-semibold text-current-line">
                  {index + 1}
                </span>
                <span>
                  <strong className="heading-h3 block">{step.title}</strong>
                  <span className="mt-1.5 block text-muted-foreground">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
