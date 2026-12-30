<<<<<<< Updated upstream
import { Badge } from "@/components/ui/badge";
=======
import * as React from "react";
import { CurrentField } from "@/components/shared/current-field";
import { RiseText } from "@/components/shared/rise-text";
>>>>>>> Stashed changes
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description: string;
  className?: string;
};

<<<<<<< Updated upstream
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
=======
export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <section
      className={cn("relative -mt-16 overflow-hidden border-b border-border bg-muted pt-16", className)}
    >
      <div className="container-page relative pt-14 sm:pt-20 lg:pt-24">
        <RiseText text={title} delay={80} className="heading-page max-w-5xl" />
        <p
          className="rise mt-6 max-w-2xl text-lead text-muted-foreground"
          style={{ "--d": "320ms" } as React.CSSProperties}
        >
          {description}
        </p>
      </div>
      <div className="relative h-32 sm:h-44">
        <CurrentField merge={0.62} />
>>>>>>> Stashed changes
      </div>
    </section>
  );
}
