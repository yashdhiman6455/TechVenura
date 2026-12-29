import * as React from "react";
import { cn } from "@/lib/utils";

type SectionTone = "default" | "dark" | "stone";
type SectionBorder = "none" | "top" | "bottom" | "both";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  bordered?: SectionBorder;
  container?: boolean;
  containerClassName?: string;
}

const toneClasses: Record<SectionTone, string> = {
  default: "bg-background text-foreground",
  dark: "bg-[#060A14] text-[#F8FAFC]",
  stone: "bg-stone-texture text-foreground",
};

const borderClasses: Record<SectionBorder, string> = {
  none: "",
  top: "border-t border-border",
  bottom: "border-b border-border",
  both: "border-y border-border",
};

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      className,
      containerClassName,
      tone = "default",
      bordered = "none",
      container = true,
      ...props
    },
    ref,
  ) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative overflow-x-clip section-padding",
          toneClasses[tone],
          borderClasses[bordered],
          tone === "dark" && "border-white/10",
          className,
        )}
        {...props}
      >
        {container ? (
          <div className={cn("container-page relative", containerClassName)}>
            {children}
          </div>
        ) : (
          children
        )}
      </section>
    );
  },
);

Section.displayName = "Section";
