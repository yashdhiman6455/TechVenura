<<<<<<< Updated upstream
import { Badge } from "@/components/ui/badge";
=======
import { KineticText, SplitLineReveal } from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: string;
<<<<<<< Updated upstream
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      data-gsap-reveal
      className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}
    >
      <Badge className="mb-4">{eyebrow}</Badge>
      <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
=======
  className?: string;
};

export function SectionHeading({ id, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-4xl", className)}>
      <KineticText id={id} as="h2" mode="inView" text={title} className="heading-h2" />
      {description && (
        <SplitLineReveal
          as="p"
          mode="scroll"
          delay={0.08}
          text={description}
          className="mt-5 max-w-2xl text-lead text-muted-foreground"
        />
>>>>>>> Stashed changes
      )}
    </div>
  );
}
