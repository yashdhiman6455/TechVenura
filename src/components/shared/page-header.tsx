import * as React from "react";
import { RiseText } from "@/components/shared/rise-text";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description: string;
  /** Something to look at beside the title. */
  visual?: React.ReactNode;
  /** Lets the visual run to the edge of the window. */
  bleed?: boolean;
  className?: string;
};

export function PageHeader({ title, description, visual, bleed, className }: PageHeaderProps) {
  return (
    <section
      className={cn("relative -mt-16 overflow-hidden border-b border-border bg-muted pt-16", className)}
    >
      <div aria-hidden="true" className="aurora" />
      <div
        className={cn(
          "container-page relative py-14 sm:py-20 lg:py-24",
          bleed && "pb-4! lg:flex lg:min-h-[34rem] lg:items-center",
          visual && !bleed && "grid items-center gap-x-10 gap-y-6 pb-8! sm:pb-10! lg:grid-cols-12 lg:py-10!",
        )}
      >
        <div className={cn(visual && "lg:col-span-6", bleed && "lg:max-w-[44%]")}>
          <RiseText text={title} delay={80} className="heading-page max-w-5xl" />
          <p
            className="rise mt-6 max-w-2xl text-lead text-muted-foreground"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            {description}
          </p>
        </div>
        {visual && !bleed && <div className="lg:col-span-6">{visual}</div>}
      </div>
      {bleed && (
        <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:left-1/2 lg:h-auto">{visual}</div>
      )}
    </section>
  );
}
