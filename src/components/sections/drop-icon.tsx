import type { ServiceDropId } from "@/data/service-drop";

export function DropIcon({ id, className }: { id: ServiceDropId; className?: string }) {
  switch (id) {
    case "website":
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="11" width="46" height="38" rx="6" stroke="currentColor" strokeWidth="3" />
          <path d="M7 21H53" stroke="currentColor" strokeWidth="3" />
          <circle cx="15" cy="16" r="1.6" fill="currentColor" />
          <circle cx="21" cy="16" r="1.6" fill="currentColor" />
          <circle cx="27" cy="16" r="1.6" fill="currentColor" />
          <path d="M15 30H32M15 38H40" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="6" width="24" height="48" rx="5" stroke="currentColor" strokeWidth="3" />
          <rect x="22" y="14" width="16" height="30" rx="2" fill="currentColor" fillOpacity="0.25" />
          <path d="M27 49H33" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "automation":
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
          <path d="M30 13L46 24L40 44H20L14 24L30 13Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M30 13V44M14 24L46 24M14 24L40 44M46 24L20 44" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.65" />
          <circle cx="30" cy="13" r="4.5" fill="currentColor" />
          <circle cx="46" cy="24" r="4" fill="currentColor" />
          <circle cx="40" cy="44" r="4" fill="currentColor" />
          <circle cx="20" cy="44" r="4" fill="currentColor" />
          <circle cx="14" cy="24" r="4" fill="currentColor" />
          <circle cx="30" cy="31" r="5" fill="currentColor" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 42H44C50 42 54 38 54 32.5C54 27.5 50.5 23.5 45.5 23C44 15.5 37.5 10 30 10C22 10 15.5 16 14.5 24C9.5 24.5 6 28.2 6 33C6 38.2 10 42 18 42Z"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M24 49H38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
  }
}
