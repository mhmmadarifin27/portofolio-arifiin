"use client";

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: Theme;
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
  const [theme, setThemeState] = useState<Theme>("dark");

  const applyTheme = useCallback((nextTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;
  }, []);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("theme");
      const initial: Theme = stored === "light" ? "light" : "dark";
      setThemeState(initial);
      applyTheme(initial);
    } catch {
      applyTheme("dark");
    }
  }, [applyTheme]);

  const setTheme = useCallback(
    (next: string) => {
      const normalized: Theme = next === "light" ? "light" : "dark";
      setThemeState(normalized);
      applyTheme(normalized);
      try {
        window.localStorage.setItem("theme", normalized);
      } catch {
        // ignore storage errors
      }
    },
    [applyTheme],
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme: theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
