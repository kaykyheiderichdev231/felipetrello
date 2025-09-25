"use client";

import { useEffect, useState } from "react";

export default function ThemeToggleBare() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // carrega preferido
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enable = saved ? saved === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", enable);
    setIsDark(enable);
  }, []);

  function toggle() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <button onClick={toggle} className="rounded-lg border px-3 py-2 dark:border-zinc-700">
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
