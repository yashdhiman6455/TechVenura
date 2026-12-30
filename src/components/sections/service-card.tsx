<<<<<<< Updated upstream
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Globe,
  Smartphone,
  PenTool,
  Sparkles,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
=======
import { ViewTransition } from "react";
import Link from "next/link";
import { Cloud, Globe, PenTool, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { AnimatedArrow, SpotlightCard } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import type { Service } from "@/data/services";

export const serviceIcons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "mobile-apps": Smartphone,
  "ui-ux-design": PenTool,
  "ai-and-automation": Sparkles,
  "cloud-and-devops": Cloud,
};

export function ServiceCard({ service }: { service: Service }) {
<<<<<<< Updated upstream
  const Icon = icons[service.slug] ?? Globe;

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.22 }}>
      <Card className="group relative h-full overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(19,99,223,0.45)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-aqua/15 blur-2xl transition-transform duration-300 group-hover:scale-125"
        />
        <CardHeader className="relative">
          <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue/15 to-aqua/25 text-blue dark:text-aqua">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <CardTitle>{service.title}</CardTitle>
          <CardDescription>{service.short}</CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-primary transition-colors hover:text-ocean dark:hover:text-cyan"
          >
            Explore service
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
=======
  const Icon = serviceIcons[service.slug] ?? Globe;

  return (
    <SpotlightCard className="flex h-full flex-col card-padding">
      <ViewTransition name={`service-badge-${service.slug}`} share="morph" default="none">
        <span className="flex size-12 items-center justify-center rounded-full border border-border bg-background text-accent">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </ViewTransition>
      <h2 className="heading-h3 mt-10">
        <Link
          href={`/services/${service.slug}`}
          transitionTypes={["nav-forward"]}
          className="after:absolute after:inset-0 after:rounded-2xl"
        >
          {service.title}
        </Link>
      </h2>
      <p className="mt-3 mb-8 text-muted-foreground">{service.short}</p>
      <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 font-semibold">
        Explore service
        <AnimatedArrow className="size-4" />
      </span>
    </SpotlightCard>
>>>>>>> Stashed changes
  );
}
