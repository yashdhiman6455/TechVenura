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
    </section>
  );
}
