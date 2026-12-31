"use client";

<<<<<<< Updated upstream
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { DropIcon } from "@/components/sections/drop-icon";
import { type ServiceDropId } from "@/data/service-drop";
import { SPRING_SNAPPY } from "@/components/shared/motion-primitives";

export function ServiceDropVisual({
  id,
  rippleKey,
  onTap,
}: {
  id: ServiceDropId;
  rippleKey: number;
  onTap: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 200 220"
      onClick={onTap}
      className="size-full cursor-pointer drop-shadow-[0_24px_50px_rgba(19,99,223,0.38)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="drop-glass" x1="40" y1="20" x2="165" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4FAFF" stopOpacity="0.94" />
          <stop offset="32%" stopColor="#47B5FF" stopOpacity="0.85" />
          <stop offset="76%" stopColor="#1363DF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#06283D" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="drop-wave-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#47B5FF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="drop-wave-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4FAFF" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#47B5FF" stopOpacity="0.14" />
        </linearGradient>
        <clipPath id="drop-clip">
          <path d="M100 12C100 12 32 80 32 138A68 68 0 0 0 168 138C168 80 100 12 100 12Z" />
        </clipPath>
      </defs>

      <path
        d="M100 12C100 12 32 80 32 138A68 68 0 0 0 168 138C168 80 100 12 100 12Z"
        fill="url(#drop-glass)"
        stroke="#F4FAFF"
        strokeOpacity="0.85"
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
            strokeOpacity="0.48"
            strokeWidth="1.8"
          />
        </g>

        {!reduceMotion && rippleKey > 0 && (
          <g key={rippleKey}>
            <motion.circle
              cx="100"
              cy="138"
              initial={{ r: 16, opacity: 0.85, strokeWidth: 3 }}
              animate={{ r: 86, opacity: 0, strokeWidth: 0.5 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              fill="none"
              stroke="#F4FAFF"
            />
            <motion.circle
              cx="100"
              cy="138"
              initial={{ r: 10, opacity: 0.65, strokeWidth: 2 }}
              animate={{ r: 70, opacity: 0, strokeWidth: 0.5 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              fill="none"
              stroke="#22D3EE"
            />
          </g>
        )}

        <ellipse cx="68" cy="76" rx="10" ry="20" transform="rotate(-24 68 76)" fill="#F4FAFF" fillOpacity="0.4" />
        <circle cx="100" cy="136" r="28" fill="#F4FAFF" fillOpacity="0.16" />
      </g>

      <g transform="translate(100 136)">
        <AnimatePresence mode="wait" initial={false}>
          <motion.g
            key={id}
            initial={reduceMotion ? false : { scale: 0.55, opacity: 0, rotate: -14 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={reduceMotion ? undefined : { scale: 0.55, opacity: 0, rotate: 14 }}
            transition={SPRING_SNAPPY}
          >
            <g transform="translate(-20 -20)">
              <DropIcon id={id} className="size-10 text-foam" />
            </g>
          </motion.g>
        </AnimatePresence>
      </g>
    </svg>
  );
}
