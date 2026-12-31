"use client";

import * as React from "react";
<<<<<<< Updated upstream
=======
import { flushSync } from "react-dom";
>>>>>>> Stashed changes

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: ResolvedTheme | undefined;
  setTheme: (theme: Theme) => void;
};

const STORAGE_KEY = "tv-theme";
const THEME_EVENT = "tv-theme-change";
const MEDIA_QUERY = "(prefers-color-scheme: dark)";

let memoryTheme: Theme | null = null;
let transitionStyleEl: HTMLStyleElement | null = null;
let transitionTimerId: number | null = null;

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: undefined,
  setTheme: () => {},
});

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === "light" || val === "dark" || val === "system") return val;
  } catch {
    // Ignore storage read failures and fall back to memoryTheme.
  }
  return memoryTheme ?? "system";
}

function readSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia(MEDIA_QUERY).matches ? "dark" : "light";
}

function subscribeTheme(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function subscribeSystem(callback: () => void) {
  const mq = window.matchMedia(MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const noopSubscribe = () => () => {};

function applyThemeToDom(resolved: ResolvedTheme) {
  const root = document.documentElement;
  if (transitionTimerId !== null) {
    window.clearTimeout(transitionTimerId);
    transitionTimerId = null;
  }
  if (!transitionStyleEl) {
    transitionStyleEl = document.createElement("style");
    transitionStyleEl.textContent =
      "*,*::before,*::after{transition:none!important;-webkit-transition:none!important}";
  }
  if (!transitionStyleEl.isConnected) {
    document.head.appendChild(transitionStyleEl);
  }

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;

  void window.getComputedStyle(root).opacity;
  transitionTimerId = window.setTimeout(() => {
    transitionStyleEl?.remove();
    transitionStyleEl = null;
    transitionTimerId = null;
  }, 1);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    () => "system" as Theme,
  );
  const systemTheme = React.useSyncExternalStore(
    subscribeSystem,
    readSystemTheme,
    () => "light" as ResolvedTheme,
  );

  const resolvedTheme: ResolvedTheme | undefined = mounted
    ? theme === "system"
      ? systemTheme
      : theme
    : undefined;

  React.useEffect(() => {
    if (!mounted || !resolvedTheme) return;
    applyThemeToDom(resolvedTheme);
  }, [mounted, resolvedTheme]);

  const setTheme = React.useCallback((next: Theme) => {
    memoryTheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Fall back cleanly to memoryTheme when localStorage is unavailable.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
