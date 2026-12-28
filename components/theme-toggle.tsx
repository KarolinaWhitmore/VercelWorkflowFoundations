"use client";

import { useEffect, useState } from "react";

type ThemeMode = "system" | "light" | "dark";

function applyTheme(mode: ThemeMode) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const shouldBeDark = mode === "dark" || (mode === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", shouldBeDark);
}

/** Compact System / Light / Dark radio pill matching the Vercel Academy theme switcher. */
export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "system" || stored === "light" || stored === "dark") {
        setTheme(stored);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  useEffect(() => {
    if (!mounted || theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [mounted, theme]);

  function handleSelect(nextMode: ThemeMode) {
    setTheme(nextMode);
    applyTheme(nextMode);
    try {
      localStorage.setItem("theme", nextMode);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  const options: Array<{ mode: ThemeMode; label: string; icon: React.ReactNode }> = [
    {
      mode: "system",
      label: "System theme",
      icon: (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5">
          <rect x="2" y="2.5" width="12" height="8.5" rx="1.25" />
          <path d="M5.5 13.5h5M8 11v2.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      mode: "light",
      label: "Light theme",
      icon: (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5">
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      mode: "dark",
      label: "Dark theme",
      icon: (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5">
          <path d="M13.2 10.2A5.5 5.5 0 0 1 5.8 2.8a5.5 5.5 0 1 0 7.4 7.4Z" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex items-center rounded-full border border-border bg-background p-0.5 dark:border-white/20 dark:bg-black"
    >
      {options.map(({ mode, label, icon }) => {
        const isActive = (mounted ? theme : "dark") === mode;
        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={() => handleSelect(mode)}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
              isActive
                ? "bg-muted text-foreground dark:bg-white/15 dark:text-white"
                : "text-muted-foreground hover:text-foreground dark:text-white/55 dark:hover:text-white"
            }`}
          >
            {icon}
          </button>
        );
      })}
    </div>
  );
}
