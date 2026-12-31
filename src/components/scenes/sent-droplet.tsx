"use client";

import { motion } from "motion/react";

const DROP = "M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z";

/** The logo droplet lands, sends out ripples and shows a tick. */
export function SentDroplet({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 120 104" className="h-24 w-28 shrink-0 overflow-visible" aria-hidden="true">
      {[0, 1, 2].map((ring) => (
        <motion.ellipse
          key={ring}
          cx="60"
          cy="84"
          rx="56"
          ry="13"
          fill="none"
          stroke="var(--current-line)"
          strokeWidth="1.5"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={still ? false : { scale: 0.15, opacity: 0 }}
          animate={
            still
              ? { scale: 1 - ring * 0.28, opacity: 0.25 + ring * 0.15 }
              : { scale: 1 - ring * 0.28, opacity: [0, 0.9, 0.25 + ring * 0.15] }
          }
          transition={{ duration: 1.3, delay: 0.42 + (2 - ring) * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        initial={still ? false : { y: -70, opacity: 0, scaleX: 0.86, scaleY: 1.14 }}
        animate={
          still
            ? { y: 0, opacity: 1 }
            : { y: [-70, 0, -9, 0], opacity: 1, scaleX: [0.86, 1.2, 0.97, 1], scaleY: [1.14, 0.78, 1.04, 1] }
        }
        transition={{ duration: 1, times: [0, 0.44, 0.72, 1], ease: ["easeIn", "easeOut", "easeInOut"] }}
      >
        <g transform="translate(28 20)">
          <path d={DROP} fill="url(#sent-droplet)" />
          <motion.path
            d="M22 41.5L29.5 49L43 34.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={still ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>
      </motion.g>
      <defs>
        <linearGradient id="sent-droplet" x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1746D1" />
          <stop offset="1" stopColor="#0B8F86" />
        </linearGradient>
      </defs>
    </svg>
  );
}
