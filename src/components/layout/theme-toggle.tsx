"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const current = theme === "system" ? resolvedTheme : theme;

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-xs text-muted-foreground shadow-sm backdrop-blur transition hover:border-foreground/40 hover:text-foreground"
    >
      {current === "dark" ? (
        <span>☀️</span>
      ) : (
        <span>🌙</span>
      )}
    </button>
  );
}

