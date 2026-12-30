"use client";

import * as React from "react";
<<<<<<< Updated upstream
import { useTheme } from "next-themes";
=======
import { useTheme } from "@/components/shared/theme-provider";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
>>>>>>> Stashed changes
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
<<<<<<< Updated upstream
  const [turn, setTurn] = React.useState(0);
=======
  const reduceMotion = useReducedMotion();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
>>>>>>> Stashed changes

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const current = resolvedTheme ?? (document.documentElement.classList.contains("dark") ? "dark" : "light");
<<<<<<< Updated upstream
    setTheme(current === "dark" ? "light" : "dark");
    setTurn((value) => value + 1);
=======
    setTheme(current === "dark" ? "light" : "dark", origin);
>>>>>>> Stashed changes
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={cn(
<<<<<<< Updated upstream
        "tv-theme-toggle relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-border/80 bg-card/70 text-foreground backdrop-blur-md transition-colors hover:border-aqua/50 hover:bg-aqua/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span key={turn} data-turn={turn} className={cn("tv-theme-icon", turn > 0 && "tv-theme-icon-spin")}>
        <Sun className="tv-icon-sun size-5" aria-hidden="true" />
        <Moon className="tv-icon-moon size-5" aria-hidden="true" />
      </span>
    </button>
=======
        "relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-foreground/40",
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
            <Sun className="size-4" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
>>>>>>> Stashed changes
  );
}
