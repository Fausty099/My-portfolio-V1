cat << 'EOF' > src/components/ThemeToggle.jsx
"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.remove("light");
      localStorage.setItem("portfolio-theme", "dark");
      setIsLight(false);
    } else {
      root.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
      setIsLight(true);
    }
  };

  if (!mounted) {
    return <div className="h-8 w-8" />;
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-sharp)] hover:text-[var(--color-sharp)]"
    >
      {isLight ? (
        <Moon size={14} strokeWidth={1.75} />
      ) : (
        <Sun size={14} strokeWidth={1.75} />
      )}
    </button>
  );
}
EOF