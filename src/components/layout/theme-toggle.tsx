"use client";

import * as React from "react";
import { useTheme } from "@/components/shared/theme-provider";
<<<<<<< Updated upstream
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
=======
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { SPRING_SNAPPY } from "@/components/shared/motion-primitives";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";
<<<<<<< Updated upstream
  const label = isDark ? "Switch to day mode" : "Switch to night mode";
=======
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
>>>>>>> Stashed changes

  const toggle = () => {
    const current = resolvedTheme ?? (document.documentElement.classList.contains("dark") ? "dark" : "light");
<<<<<<< Updated upstream
    setTheme(current === "dark" ? "light" : "dark");
=======
    setTheme(current === "dark" ? "light" : "dark", origin);
>>>>>>> Stashed changes
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={reduceMotion ? undefined : { scale: 1.05 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={SPRING_SNAPPY}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={cn(
<<<<<<< Updated upstream
        "relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-foreground/40 focus-visible:outline-none",
=======
        "relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-foreground/40",
>>>>>>> Stashed changes
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={reduceMotion ? false : { rotate: -70, scale: 0.6, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={reduceMotion ? undefined : { rotate: 70, scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Sun className="size-4 text-[#FBBF24]" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
