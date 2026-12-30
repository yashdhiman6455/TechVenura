import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
<<<<<<< Updated upstream
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[transform,background-color,color,box-shadow,opacity] duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
=======
  "group tv-btn-shine relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold leading-none transition-[transform,background-color,color,border-color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:active:scale-100 [&>svg]:shrink-0",
>>>>>>> Stashed changes
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-ocean via-blue to-[#0B52B8] text-white shadow-[0_10px_30px_-10px_rgba(19,99,223,0.65)] hover:shadow-[0_14px_36px_-10px_rgba(19,99,223,0.8)]",
        outline:
<<<<<<< Updated upstream
          "border border-border bg-card/70 text-foreground hover:bg-secondary",
        ghost: "text-foreground hover:bg-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-primary/15",
        dark: "bg-ocean text-foam hover:bg-ocean/90 dark:bg-foam dark:text-ocean",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        icon: "h-10 w-10",
=======
          "border border-border bg-transparent text-foreground hover:border-foreground/45 hover:bg-foreground/[0.04]",
        "inverse-outline":
          "border border-white/25 bg-white/[0.05] text-[#F8FAFC] hover:border-white/45 hover:bg-white/[0.1]",
        ghost:
          "text-foreground hover:bg-foreground/[0.06]",
        accent:
          "bg-accent text-accent-foreground hover:opacity-92",
      },
      size: {
        sm: "min-h-11 px-4.5 text-sm",
        default: "min-h-11 px-5 text-[0.9375rem]",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11",
>>>>>>> Stashed changes
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
