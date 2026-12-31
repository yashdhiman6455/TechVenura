import { KineticText, SplitLineReveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  description?: string;
  /** Title left, description right, on a ruled line. */
  split?: boolean;
  className?: string;
};

export function SectionHeading({ id, title, description, split = false, className }: SectionHeadingProps) {
  return (
    <div className={cn(
        split
          ? "grid gap-x-16 gap-y-5 border-t border-foreground/80 pt-6 lg:grid-cols-12 lg:items-end"
          : "max-w-4xl",
        className,
      )}>
      <KineticText id={id} as="h2" mode="inView" text={title} className={cn("heading-h2", split && "lg:col-span-7")} />
      {description && (
        <SplitLineReveal
          as="p"
          mode="scroll"
          delay={0.08}
          text={description}
          className={cn(
            "max-w-2xl text-lead text-muted-foreground",
            split ? "lg:col-span-5" : "mt-5",
          )}
        />
      )}
    </div>
  );
}
