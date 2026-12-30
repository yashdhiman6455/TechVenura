<<<<<<< Updated upstream
import { Badge } from "@/components/ui/badge";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Node.js",
  "PostgreSQL",
  "Python",
  "Docker",
  "AWS",
  "Vercel",
  "OpenAI",
];

export function TechStrip() {
  return (
    <section aria-label="Technology stack" className="border-y border-border/70 bg-card/50 py-8">
      <div className="container-page flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
        <p className="shrink-0 text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
          Built with modern tools
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {stack.map((item) => (
            <li key={item}>
              <Badge variant="outline" className="bg-background/60 px-3.5 py-1.5 text-xs font-semibold">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
=======
import { Marquee } from "@/components/watermelon/marquee";
import { techIcons } from "@/components/sections/tech-icons";

const stack = [
  "PHP", "Laravel", "Livewire", "MySQL", "JavaScript", "TypeScript", "React", "Next.js",
  "Vue.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Python", "Docker",
  "CI/CD Pipelines", "AWS EC2", "RESTful APIs", "Webhooks", "Stripe", "MCP",
  "Redux Toolkit", "Tailwind CSS", "Git", "Motion", "GSAP", "Vercel", "OpenAI",
] as const;

export function TechStrip() {
  return (
    <section
      aria-label="Technology we build with"
      className="border-y border-border bg-background py-5 text-foreground"
    >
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
