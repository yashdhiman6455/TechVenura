<<<<<<< Updated upstream
"use client";

import { ViewTransition } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Cloud,
  Globe,
  PenTool,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatedArrow,
  SpotlightCard,
  SPRING_SNAPPY,
} from "@/components/shared/motion-primitives";
=======
import { ViewTransition } from "react";
import Link from "next/link";
import { Cloud, Globe, PenTool, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { AnimatedArrow, SpotlightCard } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "mobile-apps": Smartphone,
  "ui-ux-design": PenTool,
  "ai-and-automation": Sparkles,
  "cloud-and-devops": Cloud,
};

<<<<<<< Updated upstream
const cardAccents: Record<
  string,
  { badge: string; num: string; spotlight: string }
> = {
  "web-development": {
    badge: "bg-[#1D4ED8]/10 border-[#1D4ED8]/25 text-[#1D4ED8] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]",
    num: "text-[#1D4ED8] dark:text-[#60A5FA]",
    spotlight: "rgba(29, 78, 216, 0.11)",
  },
  "mobile-apps": {
    badge: "bg-[#7C3AED]/10 border-[#7C3AED]/25 text-[#7C3AED] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]",
    num: "text-[#7C3AED] dark:text-[#A78BFA]",
    spotlight: "rgba(124, 58, 237, 0.11)",
  },
  "ui-ux-design": {
    badge: "bg-[#0284C7]/10 border-[#0284C7]/25 text-[#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]",
    num: "text-[#0284C7] dark:text-[#38BDF8]",
    spotlight: "rgba(2, 132, 199, 0.11)",
  },
  "ai-and-automation": {
    badge: "bg-[#0D9488]/10 border-[#0D9488]/25 text-[#0D9488] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]",
    num: "text-[#0D9488] dark:text-[#2DD4BF]",
    spotlight: "rgba(13, 148, 136, 0.11)",
  },
  "cloud-and-devops": {
    badge: "bg-[#D97706]/10 border-[#D97706]/25 text-[#D97706] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]",
    num: "text-[#D97706] dark:text-[#FBBF24]",
    spotlight: "rgba(217, 119, 6, 0.11)",
  },
};

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const Icon = icons[service.slug] ?? Globe;
  const theme = cardAccents[service.slug] ?? cardAccents["web-development"];
  const reduceMotion = useReducedMotion();
  const numberLabel = `0${index + 1}`;

  return (
    <SpotlightCard
      spotlightColor={theme.spotlight}
      className="flex h-full flex-col justify-between card-padding"
    >
      <div>
        <div className="flex items-center justify-between border-b border-border/75 pb-3">
          <span className="text-xs font-bold tracking-[0.16em] text-accent">
            {numberLabel}
          </span>
          <ViewTransition name={`service-badge-${service.slug}`} share="morph" default="none">
            <motion.span
              whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: 6 }}
              transition={SPRING_SNAPPY}
              className={cn(
                "relative flex size-10 items-center justify-center rounded-xl border transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:-rotate-6",
                theme.badge,
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-current opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-65"
              />
              <Icon className="relative size-4.5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            </motion.span>
          </ViewTransition>
        </div>
=======
export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.slug] ?? Globe;
>>>>>>> Stashed changes

        <h3 className="mt-3 font-heading text-lg font-bold leading-[1.2] tracking-tight text-foreground sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-4 text-base leading-[1.6] text-muted-foreground">{service.short}</p>
      </div>

      <div className="mt-6 border-t border-border/60 pt-3">
        <Link
          href={`/services/${service.slug}`}
          transitionTypes={["nav-forward"]}
          className="editorial-underline inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold leading-none text-foreground transition-colors hover:text-accent"
        >
          <span>Explore Service</span>
          <AnimatedArrow className="size-3.5" />
        </Link>
      </div>
    </SpotlightCard>
  );
}
