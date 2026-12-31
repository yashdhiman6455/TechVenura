import * as React from "react";
import { cn } from "@/lib/utils";

type SectionTone = "default" | "muted" | "dark";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** "dark" keeps the night palette in both themes. */
  tone?: SectionTone;
  container?: boolean;
  containerClassName?: string;
}

const toneClasses: Record<SectionTone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "dark bg-background text-foreground",
};

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    { children, className, containerClassName, tone = "default", container = true, ...props },
    ref,
  ) => (
    <section
      ref={ref}
      className={cn("relative overflow-x-clip section-padding", toneClasses[tone], className)}
      {...props}
    >
      {container ? (
        <div className={cn("container-page relative", containerClassName)}>{children}</div>
      ) : (
        children
      )}
    </section>
  ),
);

Section.displayName = "Section";
