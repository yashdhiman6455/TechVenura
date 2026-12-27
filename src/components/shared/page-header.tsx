import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHeader({ eyebrow, title, description, className }: PageHeaderProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-border/70 py-16 sm:py-24", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 size-[28rem] rounded-full bg-aqua/20 blur-3xl"
      />
      <div className="container-page relative">
        <Badge className="mb-5">{eyebrow}</Badge>
        <h1 className="max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
