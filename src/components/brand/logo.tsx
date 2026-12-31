import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export type LogoVariant = "color" | "white" | "dark" | "icon";

type LogoProps = SVGProps<SVGSVGElement> & {
  variant?: LogoVariant;
  ripple?: boolean;
  dropRipple?: boolean;
};

export function Logo({ variant = "color", className, ...props }: LogoProps) {
  const id = variant;
  const isIcon = variant === "icon";
  const isWhite = variant === "white";

  return (
    <span className={cn("relative inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 64 64"
        width={34}
        height={34}
        role={isIcon ? "img" : undefined}
        aria-label={isIcon ? "TechVenura mark" : undefined}
        aria-hidden={isIcon ? undefined : true}
        className="shrink-0"
        {...props}
      >
        <defs>
          <linearGradient id={`tv-droplet-${id}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
<<<<<<< Updated upstream
            <stop offset="0%" stopColor={isWhite ? "#F8FAFC" : "#0B1526"} />
            <stop offset="100%" stopColor={isWhite ? "#38BDF8" : "#1A5FD1"} />
=======
            <stop offset="0%" stopColor={isWhite ? "#F8FAFC" : "#1746D1"} />
            <stop offset="100%" stopColor={isWhite ? "#38BDF8" : "#0B8F86"} />
>>>>>>> Stashed changes
          </linearGradient>
          <clipPath id={`tv-clip-${id}`}>
            <path d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z" />
          </clipPath>
        </defs>

        {isWhite ? (
          <path
            d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z"
            fill={`url(#tv-droplet-${id})`}
          />
        )}

        <g clipPath={`url(#tv-clip-${id})`}>
          <path
            d="M14 43C20 37.5 25 37.5 32 42.5C39 47.5 44 47.5 50 42"
            fill="none"
            stroke={isWhite ? "#38BDF8" : "#F8FAFC"}
            strokeOpacity={0.75}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M18 31C22.5 31 25 34.5 28.5 40.5C30.2 43.5 31.2 46 32 48.5C32.8 46 33.8 43.5 35.5 40.5C39 34.5 41.5 31 46 31"
            fill="none"
<<<<<<< Updated upstream
            stroke={isWhite ? "#F8FAFC" : "#38BDF8"}
=======
            stroke="#F8FAFC"
>>>>>>> Stashed changes
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {!isIcon && (
        <span
          className={cn(
            "font-heading text-xl font-bold tracking-tight sm:text-[1.35rem]",
            isWhite ? "text-[#F8FAFC]" : "text-foreground",
          )}
        >
          Tech<span className={isWhite ? "text-[#38BDF8]" : "text-accent"}>Venura</span>
        </span>
      )}
    </span>
  );
}
