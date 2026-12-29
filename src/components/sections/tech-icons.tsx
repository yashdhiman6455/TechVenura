import type * as React from "react";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

export function PhpIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="11" ry="6.8" fill="#777BB4" />
      <path
        d="M5.4 14.9V9.8h1.7a1.3 1.3 0 0 1 0 2.6H5.4M10.2 8.2v4.2m0-1.6a1.3 1.3 0 0 1 2.6 0v1.6M15.1 14.9V9.8h1.7a1.3 1.3 0 0 1 0 2.6h-1.7"
        stroke="#FFFFFF"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LaravelIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.2 6.2 8.1 4l3.9 2.2v4.4l3.9-2.2 3.9 2.2v4.5L12 19.6l-7.8-4.5V6.2Z"
        fill="#FF2D20"
        fillOpacity="0.14"
        stroke="#FF2D20"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m4.2 6.2 3.9 2.2L12 6.2m-3.9 2.2v4.5l3.9 2.2 3.9-2.2V8.4M12 15.1v4.5"
        stroke="#FF2D20"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LivewireIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("text-[#DB2777] dark:text-[#FB70A9]", className)} aria-hidden="true">
      <path
        d="M13.3 2.8 6.4 13h5l-1 8.2L17.6 11h-5l.7-8.2Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 9.2 2.5 12l1.7 2.8M19.8 9.2 21.5 12l-1.7 2.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MysqlIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6.2" rx="7.2" ry="2.6" fill="#00758F" fillOpacity="0.22" stroke="#0284C7" strokeWidth="1.5" />
      <path
        d="M4.8 6.2v11.3c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7V6.2"
        stroke="#0284C7"
        strokeWidth="1.5"
      />
      <path
        d="M4.8 11.7c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7"
        stroke="#F29111"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
      <path
        d="M10.7 10.6v5.5a1.85 1.85 0 0 1-3.1 1.4M17.2 11.6a1.75 1.75 0 0 0-1.7-1c-.9 0-1.6.5-1.6 1.3 0 1.9 3.4 1 3.4 3.2 0 1-.8 1.7-1.9 1.7a2 2 0 0 1-1.9-1.1"
        stroke="#0B1220"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
      <path
        d="M6 10.8h4.8M8.4 10.8v6M17.4 11.7a1.7 1.7 0 0 0-1.7-1c-.9 0-1.6.5-1.6 1.3 0 1.9 3.4 1 3.4 3.2 0 1-.8 1.7-1.9 1.7a2 2 0 0 1-1.9-1.1"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReactIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("text-[#0284C7] dark:text-[#38BDF8]", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.7"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.7"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function NextJsIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9.2"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.7 15.8V8.4l7.6 9.8M15.3 8.4v4.4"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VueIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M2.5 4.5h4.2L12 13.5l5.3-9h4.2L12 20.5 2.5 4.5Z" fill="#42B883" />
      <path d="M6.7 4.5h3.2L12 8.1l2.1-3.6h3.2L12 13.5 6.7 4.5Z" fill="#35495E" />
    </svg>
  );
}

export function NodeJsIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
        fill="#5FA04E"
        fillOpacity="0.2"
        stroke="#5FA04E"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5v-5l5 5v-5"
        stroke="#5FA04E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpressIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.2 12.2h6.4c0-2-1.2-3.4-3.1-3.4a3.2 3.2 0 1 0 .2 6.4c1.2 0 2.1-.5 2.6-1.3M13.4 9.1l5.6 6.2M19 9.1l-5.6 6.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MongoDbIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.2 2.5c-.4.9-4.7 4.7-4.7 10 0 3.7 2.2 6.4 4.1 7.6l.3 2h.8l.3-2c1.9-1.2 4.1-3.9 4.1-7.6 0-5.3-4.5-9.1-4.9-10Z"
        fill="#47A248"
      />
      <path d="M12 6.4v13.8" stroke="#D1FAE5" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function PostgresIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.2c-4.4 0-7.5 2.4-7.5 6.4 0 3.2 2 5.4 4.3 6.2v3.7a1.5 1.5 0 0 0 3 0v-2.4h1.4v2.4a1.5 1.5 0 0 0 3 0V15c1.8-.9 3.3-2.9 3.3-5.4 0-4-3.1-6.4-7.5-6.4Z"
        fill="#336791"
        fillOpacity="0.2"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9.6" cy="9.2" r="1" fill="#3B82F6" />
      <circle cx="14.4" cy="9.2" r="1" fill="#3B82F6" />
    </svg>
  );
}

export function PythonIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M11.8 3C8.8 3 9 4.3 9 4.3v2.2h5.4v.8H7.2S4 7 4 10.4s2.8 3.3 2.8 3.3h1.6v-2s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V5.2S18 3 11.8 3Z"
        fill="#3776AB"
      />
      <path
        d="M12.2 21c3 0 2.8-1.3 2.8-1.3v-2.2H9.6v-.8h7.2s3.2.3 3.2-3.1-2.8-3.3-2.8-3.3h-1.6v2s.1 2.5-2.5 2.5H8.9s-2.4 0-2.4 2.3v1.7S6 21 12.2 21Z"
        fill="#F59E0B"
      />
      <circle cx="10.4" cy="5.2" r="0.8" fill="#FFFFFF" />
      <circle cx="13.6" cy="18.8" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

export function DockerIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.2 13h14.4c1.3 0 2.2-.7 2.8-1.6.5.8 1.2 1.2 1.8 1.2-.5 1.1-1.3 1.7-2.2 2-1.1 3.5-4.3 5.4-8.8 5.4-5.2 0-8.4-2.8-8-7Z"
        fill="#2496ED"
      />
      <path
        d="M6.2 9.4h2.5v2.3H6.2V9.4Zm3.2 0h2.5v2.3H9.4V9.4Zm3.2 0h2.5v2.3h-2.5V9.4ZM9.4 6.2h2.5v2.3H9.4V6.2Zm3.2 0h2.5v2.3h-2.5V6.2Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function CiCdIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("text-[#0D9488] dark:text-[#2DD4BF]", className)} aria-hidden="true">
      <path
        d="M7.5 8.2a3.8 3.8 0 0 0 0 7.6c1.6 0 2.8-1.1 4.5-3.8 1.7-2.7 2.9-3.8 4.5-3.8a3.8 3.8 0 1 1 0 7.6c-1.6 0-2.8-1.1-4.5-3.8-1.7-2.7-2.9-3.8-4.5-3.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="m17.8 6.4 1.8 1.8-1.8 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RestApiIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="m8 7.5-4.5 4.5L8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.5 6.5l-3 11"
        stroke="#3B82F6"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WebhooksIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 16.5A3.2 3.2 0 1 1 14.8 13h-3.6M11.6 6.2a3.2 3.2 0 1 1 3.7 4.4l-2 3.1M6.3 15.8a3.2 3.2 0 1 1 2.7-5l2-3.1"
        stroke="#F43F5E"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.4" r="1.4" fill="#F43F5E" />
      <circle cx="7.4" cy="15.8" r="1.4" fill="#F43F5E" />
      <circle cx="16.8" cy="15.8" r="1.4" fill="#F43F5E" />
    </svg>
  );
}

export function StripeIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
      <path
        d="M14.7 10.1c-.9-.4-1.7-.6-2.4-.6-.9 0-1.4.3-1.4.9 0 1.4 4.3.8 4.3 3.7 0 1.9-1.5 3-3.7 3-1.2 0-2.4-.3-3.3-.8v-2.1c1 .6 2 .9 3 .9 1 0 1.5-.3 1.5-1 0-1.5-4.3-.8-4.3-3.6 0-1.8 1.4-2.9 3.6-2.9 1 0 2 .2 2.7.5v2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function McpIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="6.2" cy="12" r="2.6" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.65" />
      <circle cx="17.8" cy="7.2" r="2.2" className="stroke-[#0D9488] dark:stroke-[#2DD4BF]" strokeWidth="1.65" />
      <circle cx="17.8" cy="16.8" r="2.2" className="stroke-[#0D9488] dark:stroke-[#2DD4BF]" strokeWidth="1.65" />
      <path
        d="M8.6 11l7-3M8.6 13l7 3"
        className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReduxIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="8.6" ry="3.4" transform="rotate(-30 12 12)" stroke="#764ABC" strokeWidth="1.45" />
      <ellipse cx="12" cy="12" rx="8.6" ry="3.4" transform="rotate(30 12 12)" stroke="#764ABC" strokeWidth="1.45" />
      <ellipse cx="12" cy="12" rx="8.6" ry="3.4" transform="rotate(90 12 12)" stroke="#764ABC" strokeWidth="1.45" />
      <circle cx="12" cy="12" r="1.7" fill="#764ABC" />
    </svg>
  );
}

export function TailwindIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 6c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2Zm-4.8 6.5c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2Z"
        fill="#06B6D4"
      />
    </svg>
  );
}

export function GitIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="6.5" r="2.1" stroke="#F05032" strokeWidth="1.6" />
      <circle cx="8" cy="17.5" r="2.1" stroke="#F05032" strokeWidth="1.6" />
      <circle cx="16.5" cy="9.5" r="2.1" stroke="#F05032" strokeWidth="1.6" />
      <path d="M8 8.6v6.8M8 14.5c2.6 0 8.5-1.1 8.5-2.9" stroke="#F05032" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function AwsIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.8 14.2a3.6 3.6 0 0 1-.4-7.2A5 5 0 0 1 16 6.4a3.9 3.9 0 0 1 1.1 7.6"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.2 17.3c3.9 2.2 9.4 2.3 13.3.3m-1.8-1.2 2.2 1-.9 2.1"
        stroke="#FF9900"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VercelIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m12 4.5 8.5 14.8h-17L12 4.5Z" fill="currentColor" />
    </svg>
  );
}

export function OpenAiIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" stroke="#10A37F" strokeWidth="1.45" strokeDasharray="3.5 2.5" />
      <path
        d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z"
        stroke="#10A37F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.5" fill="#10A37F" />
    </svg>
  );
}

export function MotionIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="3.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" strokeOpacity="0.45" />
      <path
        d="M6.8 15.2V8.8L10 12.2l3.2-3.4v6.4M16.2 8.8l2 3.2-2 3.2"
        stroke="#0B1220"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GsapIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("text-[#65A30D] dark:text-[#88CE02]", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.55" />
      <path
        d="M12.5 7.2 8.6 12.4h3.5l-.8 4.4 4.1-5.2H12l.5-4.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export const techIcons: Record<string, (props: IconProps) => React.JSX.Element> = {
  PHP: PhpIcon,
  Laravel: LaravelIcon,
  Livewire: LivewireIcon,
  MySQL: MysqlIcon,
  JavaScript: JavaScriptIcon,
  TypeScript: TypeScriptIcon,
  React: ReactIcon,
  "Next.js": NextJsIcon,
  "Vue.js": VueIcon,
  "Node.js": NodeJsIcon,
  "Express.js": ExpressIcon,
  MongoDB: MongoDbIcon,
  PostgreSQL: PostgresIcon,
  Python: PythonIcon,
  Docker: DockerIcon,
  "CI/CD Pipelines": CiCdIcon,
  "RESTful APIs": RestApiIcon,
  Webhooks: WebhooksIcon,
  Stripe: StripeIcon,
  MCP: McpIcon,
  "Redux Toolkit": ReduxIcon,
  "Tailwind CSS": TailwindIcon,
  Git: GitIcon,
  "AWS EC2": AwsIcon,
  Vercel: VercelIcon,
  Motion: MotionIcon,
  GSAP: GsapIcon,
  OpenAI: OpenAiIcon,
};
