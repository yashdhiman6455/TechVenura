<<<<<<< Updated upstream
=======
"use client";

import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { DropIcon } from "@/components/sections/drop-icon";
import { serviceDropOptions, type ServiceDropId } from "@/data/service-drop";

export function ServiceDropVisual({
  id,
  rippleKey,
  onTap,
}: {
  id: ServiceDropId;
  rippleKey: number;
  onTap: () => void;
}) {
  return (
    <svg
      viewBox="0 0 200 220"
      onClick={onTap}
      className="size-full cursor-pointer drop-shadow-[0_24px_50px_rgba(19,99,223,0.35)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="drop-glass" x1="40" y1="20" x2="165" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4FAFF" stopOpacity="0.92" />
          <stop offset="32%" stopColor="#47B5FF" stopOpacity="0.82" />
          <stop offset="76%" stopColor="#1363DF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#06283D" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id="drop-wave-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#47B5FF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="drop-wave-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4FAFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#47B5FF" stopOpacity="0.12" />
        </linearGradient>
        <clipPath id="drop-clip">
          <path d="M100 12C100 12 32 80 32 138A68 68 0 0 0 168 138C168 80 100 12 100 12Z" />
        </clipPath>
      </defs>

      <path
        d="M100 12C100 12 32 80 32 138A68 68 0 0 0 168 138C168 80 100 12 100 12Z"
        fill="url(#drop-glass)"
        stroke="#F4FAFF"
        strokeOpacity="0.8"
        strokeWidth="2"
      />

      <g clipPath="url(#drop-clip)">
        <g className="tv-drop-wave">
          <path
            d="M-60 152Q-30 138 0 152T60 152T120 152T180 152T240 152V220H-60Z"
            fill="url(#drop-wave-back)"
          />
        </g>
        <g className="tv-drop-wave" style={{ animationDuration: "7s", animationDelay: "-2.5s" }}>
          <path
            d="M-60 168Q-30 156 0 168T60 168T120 168T180 168T240 168V220H-60Z"
            fill="url(#drop-wave-front)"
          />
          <path
            d="M-60 168Q-30 156 0 168T60 168T120 168T180 168T240 168"
            fill="none"
            stroke="#F4FAFF"
            strokeOpacity="0.45"
            strokeWidth="1.8"
          />
        </g>

        {rippleKey > 0 && (
          <g key={rippleKey} className="tv-drop-ripple">
            <circle
              cx="100"
              cy="140"
              r="46"
              fill="none"
              stroke="#F4FAFF"
              strokeOpacity="0.8"
              strokeWidth="2.5"
            />
          </g>
        )}

        <ellipse cx="68" cy="76" rx="10" ry="20" transform="rotate(-24 68 76)" fill="#F4FAFF" fillOpacity="0.38" />
        <circle cx="100" cy="136" r="28" fill="#F4FAFF" fillOpacity="0.14" />
      </g>

      <g transform="translate(80 116)">
        {serviceDropOptions.map((option) => (
          <g
            key={option.id}
            className="tv-drop-icon"
            style={{ opacity: option.id === id ? 1 : 0 }}
          >
<<<<<<< Updated upstream
            <DropIcon id={option.id} className="size-10 text-foam" />
          </g>
        ))}
=======
            <g transform="translate(-20 -20)">
              <DropIcon id={id} className="size-10 text-foreground" />
            </g>
          </motion.g>
        </AnimatePresence>
>>>>>>> Stashed changes
      </g>
    </svg>
  );
}
