"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

/** Light and dark switch. The choice is saved in localStorage and applied before first paint (see the script in layout.tsx). */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>();

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // private mode: the choice just lasts for this visit
    }
  };

  return (
    <button
      type="button"
      className="theme"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : theme === "light" ? "Switch to dark theme" : "Switch theme"}
    >
      {/* both icons are in the page; the stylesheet shows the one for the other theme */}
      <svg className="to-dark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
      </svg>
      <svg className="to-light" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
