<<<<<<< Updated upstream
"use client";

import {
  Reveal,
  ScrollParallax,
  ScrollVelocityMarquee,
  type MarqueeItem,
} from "@/components/shared/motion-primitives";
import { techIcons } from "@/components/sections/tech-icons";

const stackLabels = [
  "PHP",
  "Laravel",
  "Livewire",
  "MySQL",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Python",
  "Docker",
  "CI/CD Pipelines",
  "AWS EC2",
  "RESTful APIs",
  "Webhooks",
  "Stripe",
  "MCP",
  "Redux Toolkit",
  "Tailwind CSS",
  "Git",
  "Motion",
  "GSAP",
  "Vercel",
  "OpenAI",
=======
import { Marquee } from "@/components/watermelon/marquee";
import { techIcons } from "@/components/sections/tech-icons";

const stack = [
  "PHP", "Laravel", "Livewire", "MySQL", "JavaScript", "TypeScript", "React", "Next.js",
  "Vue.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Python", "Docker",
  "CI/CD Pipelines", "AWS EC2", "RESTful APIs", "Webhooks", "Stripe", "MCP",
  "Redux Toolkit", "Tailwind CSS", "Git", "Motion", "GSAP", "Vercel", "OpenAI",
>>>>>>> Stashed changes
] as const;

const stack: MarqueeItem[] = stackLabels.map((label) => {
  const Icon = techIcons[label];
  return {
    label,
    icon: Icon ? <Icon className="size-4" /> : undefined,
  };
});

export function TechStrip() {
  return (
    <section
      aria-label="Technology stack"
      className="bg-dot-matrix relative overflow-hidden border-b border-border bg-[#EDF2F7]/75 py-4 dark:bg-[#09111F]"
    >
<<<<<<< Updated upstream
      <div className="container-page relative flex flex-col items-center grid-gap lg:flex-row">
        <ScrollParallax offset={0} xOffset={-18} className="shrink-0">
          <Reveal y={14}>
            <p className="text-sm font-semibold text-accent">
              Built on proven technology
            </p>
          </Reveal>
        </ScrollParallax>
        <div className="min-w-0 w-full flex-1">
          <ScrollVelocityMarquee items={stack} baseVelocity={-32} />
        </div>
      </div>
=======
      <Marquee
        pauseOnHover
        duration={90}
        className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {stack.map((label) => {
          const Icon = techIcons[label];
          return (
            <span
              key={label}
              className="inline-flex shrink-0 items-center gap-2.5 text-base font-medium whitespace-nowrap text-muted-foreground"
            >
              {Icon && <Icon className="size-5" aria-hidden="true" />}
              {label}
            </span>
          );
        })}
      </Marquee>
>>>>>>> Stashed changes
    </section>
  );
}
