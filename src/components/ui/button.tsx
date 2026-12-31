import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group tv-btn-shine relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold leading-none transition-[transform,background-color,color,border-color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:active:scale-100 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(6,10,20,0.08)] hover:opacity-92",
        inverse:
          "bg-[#F8FAFC] text-[#060A14] shadow-[0_1px_2px_rgba(6,10,20,0.12)] hover:bg-[#E2E8F0]",
        outline:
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
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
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
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
