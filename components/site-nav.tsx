"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { links, site } from "@/lib/content";
import { ThemeIcon } from "./icons";
import { Logo } from "./logo";

export function SiteNav() {
  const ref = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

    const onScroll = () => {
      // the bar is sticky at top:0, so it's "stuck" once the page has scrolled past where it started
      const el = ref.current;
      if (el) el.dataset.stuck = String(window.scrollY > el.offsetTop - 1 && window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <nav ref={ref} className="nav" aria-label="Main">
      <Link href="/" className="nav-brand">
        {site.name}
      </Link>
      <div className="nav-right">
        <Link href="/#work" className="nav-link">
          Work
        </Link>
        <Link href="/#projects" className="nav-link">
          Projects
        </Link>
        <Link href="/skills" className="nav-link">
          Skills
        </Link>
        <Link href="/#craft" className="nav-link">
          Craft
        </Link>
        <span className="nav-sep" />
        <a href={links.github} className="icon-btn" aria-label="GitHub">
          <Logo name="github" size={17} brand={false} />
        </a>
        <a href={links.x} className="icon-btn" aria-label="X">
          <Logo name="x" size={15} brand={false} />
        </a>
        <a href={links.discord} className="icon-btn" aria-label="Discord">
          <Logo name="discord" size={18} brand={false} />
        </a>
        <span className="nav-sep" />
        <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          <ThemeIcon />
        </button>
      </div>
    </nav>
  );
}
