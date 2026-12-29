import type { ServiceDropId } from "@/data/service-drop";
import { cn } from "@/lib/utils";

export function DropIcon({ id, className }: { id: ServiceDropId; className?: string }) {
  const base = cn(
    "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6",
    className,
  );

  switch (id) {
    case "website":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M2.5 8.5H21.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="6" cy="6.25" r="0.85" fill="currentColor" />
          <circle cx="8.75" cy="6.25" r="0.85" fill="currentColor" />
          <path
            d="M7 13H12.5M7 16H16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="opacity-80"
          />
          <circle cx="17" cy="13" r="1.5" fill="var(--current-line)" className="transition-transform duration-300 group-hover:scale-125" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <rect
            x="6.5"
            y="2.5"
            width="11"
            height="19"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="9"
            y="6"
            width="6"
            height="9.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="18.25" r="1" fill="var(--current-line)" />
        </svg>
      );
    case "automation":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <rect x="3" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="15" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="9" y="14.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M9 7H15M6 10V13.5C6 15.5 7 17.5 9 17.5M18 10V13.5C18 15.5 17 17.5 15 17.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7" r="1.5" fill="var(--current-line)" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path
            d="M7 17.5H17.2C19.6 17.5 21.5 15.6 21.5 13.2C21.5 10.9 19.7 9 17.4 8.9C16.7 5.8 14 3.5 10.8 3.5C7.1 3.5 4.1 6.4 4 10.1C2.5 10.7 1.5 12.1 1.5 13.8C1.5 15.8 3.2 17.5 7 17.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14L12 11.5L14.5 14M12 11.5V16.5"
            stroke="var(--current-line)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
