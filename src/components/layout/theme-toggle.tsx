"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [turn, setTurn] = React.useState(0);

  const toggle = () => {
    const current = resolvedTheme ?? (document.documentElement.classList.contains("dark") ? "dark" : "light");
    setTheme(current === "dark" ? "light" : "dark");
    setTurn((value) => value + 1);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={cn(
        "tv-theme-toggle relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-border/80 bg-card/70 text-foreground backdrop-blur-md transition-colors hover:border-aqua/50 hover:bg-aqua/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span key={turn} data-turn={turn} className={cn("tv-theme-icon", turn > 0 && "tv-theme-icon-spin")}>
        <Sun className="tv-icon-sun size-5" aria-hidden="true" />
        <Moon className="tv-icon-moon size-5" aria-hidden="true" />
      </span>
    </button>
  );
}
