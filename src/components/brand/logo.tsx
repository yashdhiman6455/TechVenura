import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export type LogoVariant = "color" | "white" | "dark" | "icon";

type LogoProps = SVGProps<SVGSVGElement> & {
  variant?: LogoVariant;
  ripple?: boolean;
  dropRipple?: boolean;
};

export function Logo({ variant = "color", ripple = false, dropRipple = false, className, ...props }: LogoProps) {
  const id = variant;
  const isIcon = variant === "icon";
  const wordmarkFill = variant === "white" ? "#FFFFFF" : variant === "dark" ? "#06283D" : "#06283D";
  const showGradient = variant === "color";

  return (
    <span className={cn("relative inline-flex items-center gap-2.5", ripple && "tv-ripple", className)}>
      <span className={cn("relative inline-flex rounded-full", dropRipple && "tv-ripple")}>
      <svg
        viewBox="0 0 64 64"
        width={isIcon ? 40 : 40}
        height={isIcon ? 40 : 40}
        role={isIcon ? "img" : undefined}
        aria-label={isIcon ? "TechVenura droplet logo" : undefined}
        aria-hidden={isIcon ? undefined : true}
        className="shrink-0"
        {...props}
      >
        <defs>
          <linearGradient id={`tv-droplet-${id}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
<<<<<<< Updated upstream
            <stop offset="0%" stopColor="#1363DF" />
            <stop offset="55%" stopColor="#47B5FF" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id={`tv-wave-${id}`} x1="18" y1="30" x2="46" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={showGradient ? "#06283D" : variant === "white" ? "#1363DF" : "#47B5FF"} />
            <stop offset="100%" stopColor={showGradient ? "#1363DF" : variant === "white" ? "#22D3EE" : "#1363DF"} />
=======
            <stop offset="0%" stopColor={isWhite ? "#F8FAFC" : "#1746D1"} />
            <stop offset="100%" stopColor={isWhite ? "#38BDF8" : "#0B8F86"} />
>>>>>>> Stashed changes
          </linearGradient>
          <clipPath id={`tv-clip-${id}`}>
            <path d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z" />
          </clipPath>
        </defs>

        {variant === "white" ? (
          <path
            d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        ) : variant === "dark" ? (
          <path
            d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z"
            fill="#06283D"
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
            stroke={variant === "white" ? "#FFFFFF" : variant === "dark" ? "#47B5FF" : "#F4FAFF"}
            strokeOpacity={variant === "white" ? 0.55 : 0.5}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 31C22.5 31 25 34.5 28.5 40.5C30.2 43.5 31.2 46 32 48.5C32.8 46 33.8 43.5 35.5 40.5C39 34.5 41.5 31 46 31"
            fill="none"
<<<<<<< Updated upstream
            stroke={`url(#tv-wave-${id})`}
            strokeWidth="5"
=======
            stroke="#F8FAFC"
            strokeWidth="4.2"
>>>>>>> Stashed changes
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 53C25 50 28 50 32 53C36 56 39 56 44 53"
            fill="none"
            stroke={variant === "white" ? "#FFFFFF" : variant === "dark" ? "#22D3EE" : "#22D3EE"}
            strokeOpacity={variant === "white" ? 0.6 : 0.75}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
      </span>

      {!isIcon && (
        <span
          className="font-heading text-[1.35rem] font-extrabold tracking-tight sm:text-[1.45rem]"
          style={{ color: wordmarkFill }}
        >
          Tech<span style={{ color: variant === "white" ? "#47B5FF" : variant === "dark" ? "#1363DF" : "#1363DF" }}>Venura</span>
        </span>
      )}
    </span>
  );
}
