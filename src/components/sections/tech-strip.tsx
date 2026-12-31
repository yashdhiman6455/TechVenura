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
    </section>
  );
}
