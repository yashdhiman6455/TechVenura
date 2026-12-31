import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
<<<<<<< Updated upstream
  "inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors",
=======
  "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-colors",
>>>>>>> Stashed changes
  {
    variants: {
      variant: {
        default: "border-foreground/15 bg-card/80 text-muted-foreground",
        secondary: "border-border bg-secondary/80 text-secondary-foreground",
        outline: "border-border text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
