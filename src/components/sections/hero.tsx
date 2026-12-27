import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { ServiceDrop } from "@/components/sections/service-drop";
import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-40 size-[34rem] rounded-full bg-aqua/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-40 size-[30rem] rounded-full bg-cyan/15 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <div className="max-w-2xl">
          <Badge className="mb-6 gap-2 px-3 py-1.5 text-xs whitespace-nowrap sm:px-4">
            <span className="size-1.5 shrink-0 rounded-full bg-cyan" />
            Smooth software for growing businesses
          </Badge>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
            Digital products that <span className="gradient-text">move with clarity.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            TechVenura designs, builds, and scales web, mobile, and cloud solutions—turning complex
            ideas into calm, dependable software that feels effortless to use.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a Project <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                <Link href="/work">
                  <Play className="size-4" aria-hidden="true" /> View Our Work
                </Link>
              </Button>
            </Magnetic>
          </div>
          <p className="mt-8 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Web · Mobile · UI/UX · AI · Cloud
          </p>
        </div>
        <div className="relative" id="hero-visual-slot">
          <ServiceDrop />
        </div>
      </div>
    </section>
  );
}
