"use client";

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type ThemeId =
  | "dark"
  | "light"
  | "green"
  | "blue"
  | "brown"
  | "pink"
  | "yellow"
  | "red";

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  swatch: string;
  accent: string;
  isDark: boolean;
}

export const THEMES: ThemeMeta[] = [
  { id: "dark", name: "Hitam", swatch: "#171717", accent: "#fbe400", isDark: true },
  { id: "light", name: "Putih", swatch: "#f5f5f5", accent: "#d97706", isDark: false },
  { id: "green", name: "Hijau", swatch: "#10b981", accent: "#10b981", isDark: true },
  { id: "blue", name: "Biru", swatch: "#38bdf8", accent: "#38bdf8", isDark: true },
  { id: "brown", name: "Coklat", swatch: "#b45309", accent: "#f59e0b", isDark: true },
  { id: "pink", name: "Pink", swatch: "#f472b6", accent: "#f472b6", isDark: true },
  { id: "yellow", name: "Kuning", swatch: "#fde047", accent: "#fde047", isDark: true },
  { id: "red", name: "Merah", swatch: "#ef4444", accent: "#ef4444", isDark: true },
];

const VALID_THEMES = new Set<ThemeId>(THEMES.map((t) => t.id));

const themeListeners = new Set<() => void>();
let memoryTheme: ThemeId | null = null;

function readStoredTheme(): ThemeId {
  if (typeof window === "undefined") return "dark";
  if (memoryTheme && VALID_THEMES.has(memoryTheme)) return memoryTheme;
  try {
    const stored = window.localStorage.getItem("theme") as ThemeId | null;
    if (stored && VALID_THEMES.has(stored)) {
      memoryTheme = stored;
      return stored;
    }
  } catch {
    // ignore storage errors in restricted webviews / private mode
  }
  return "dark";
}

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "theme") {
      const next = e.newValue as ThemeId | null;
      memoryTheme = next && VALID_THEMES.has(next) ? next : "dark";
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerTheme(): ThemeId {
  return "dark";
}

function applyThemeToDom(nextTheme: ThemeId) {
  const root = document.documentElement;
  const isLight = nextTheme === "light";
  root.setAttribute("data-theme", nextTheme);
  root.classList.remove("light", "dark");
  root.classList.add(isLight ? "light" : "dark");
  root.style.colorScheme = isLight ? "light" : "dark";
}

interface ThemeContextValue {
  theme: ThemeId;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  resolvedTheme: "dark",
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProviderContext({
  children,
}: {
  children: ReactNode;
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    getServerTheme,
  );

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const setTheme = useCallback((next: string) => {
    const normalized: ThemeId = VALID_THEMES.has(next as ThemeId)
      ? (next as ThemeId)
      : "dark";
    memoryTheme = normalized;
    try {
      window.localStorage.setItem("theme", normalized);
    } catch {
      // ignore storage errors
    }
    applyThemeToDom(normalized);
    themeListeners.forEach((listener) => listener());
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme: theme === "light" ? "light" : "dark",
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
