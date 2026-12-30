"use client";

/*
 * Continuous Tabs, adapted from Watermelon UI (https://ui.watermelon.sh), MIT License.
 * Copyright (c) 2025-present Watermelon Contributors.
 * Changes: controlled by the parent, server-rendered, uses this site's theme
 * tokens, and exposes the selected filter to assistive tech.
 */
import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type ContinuousTabsProps = {
  items: readonly string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
};

export function ContinuousTabs({ items, value, onChange, label, className }: ContinuousTabsProps) {
  const pillId = React.useId();

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border bg-card p-1.5 [scrollbar-width:none]",
        className,
      )}
    >
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item)}
            className="relative min-h-10 shrink-0 rounded-full px-4.5 text-sm font-medium focus-visible:-outline-offset-2"
          >
            {active && (
              <motion.span
                layoutId={pillId}
                transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.9 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <span
              className={cn(
                "relative transition-colors duration-200",
                active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </span>
          </button>
        );
      })}
    </div>
  );
}
