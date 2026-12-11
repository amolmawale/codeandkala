"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({
  variant = "light-surface",
}: {
  variant?: "light-surface" | "dark-surface";
}) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ck-theme", next);
    } catch {
      // ignore storage errors
    }
  }

  const baseClass =
    variant === "dark-surface"
      ? "inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-[#F7F3ED] hover:bg-white/20 transition-colors"
      : "inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#242424]/15 bg-white text-[#242424] hover:border-[#B9684B] hover:text-[#B9684B] transition-colors";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted && theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        mounted && theme === "dark"
          ? "Switch to Light Mode"
          : "Switch to Dark Mode"
      }
      className={baseClass}
    >
      {mounted && theme === "dark" ? (
        <Sun className="w-4 h-4 text-[#E6A991]" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </button>
  );
}
