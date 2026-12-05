"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/lib/content";
import { GlobeIcon } from "./icons";
import { Logo } from "./logo";
import { Rows } from "./rows";

type View = "list" | "grid";
const KEY = "projects-view";

// marks under /logos are single-color, so they follow the theme; project logos keep their own colors
const Mark = ({ src, size, className }: { src: string; size: number; className?: string }) =>
  src.startsWith("/logos/") ? (
    <Logo name={src.slice(7, -4)} size={size} brand={false} className={className} />
  ) : (
    <img className={className} src={src} alt="" width={size} height={size} />
  );

const primary = (p: Project) => p.site ?? p.repo ?? "#";

/** Projects as rows or a preview grid. The choice is remembered per visitor. */
export function Projects({ items }: { items: Project[] }) {
  const [view, setView] = useState<View>("list");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "list" || saved === "grid") setView(saved);
    } catch {}
  }, []);

  const choose = (next: View) => {
    if (next === view) return;
    setAnimate(true);
    setView(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  };

  return (
    <div>
      <div className="head">
        <h2>Projects</h2>
        <div className="tools">
          <div className="toggle" role="radiogroup" aria-label="Project layout">
            {(["list", "grid"] as const).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={view === k} onClick={() => choose(k)}>
                {k === "list" ? "List" : "Grid"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === "list" ? (
        <div key="list" className="list" data-animate={animate ? "" : undefined}>
          <Rows
            items={items.map((p) => ({
              key: p.title,
              href: primary(p),
              preview: p.image,
              label: (
                <>
                  <Mark src={p.logo} size={16} className="logo" />
                  {p.title}
                </>
              ),
              meta: p.tagline,
            }))}
          />
        </div>
      ) : (
        <ul key="grid" className="grid" data-animate={animate ? "" : undefined}>
          {items.map((p, i) => (
            <li key={p.title} className="card" style={{ "--i": i } as React.CSSProperties}>
              <a className="shot" href={primary(p)} target="_blank" rel="noreferrer" aria-label={p.title}>
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <Mark src={p.logo} size={56} className="shot-mark" />
                )}
              </a>
              <div className="card-head">
                <a className="card-name" href={primary(p)} target="_blank" rel="noreferrer">
                  <Mark src={p.logo} size={16} className="logo" />
                  <span>{p.title}</span>
                </a>
                <span className="card-icons">
                  {p.site && (
                    <a href={p.site} target="_blank" rel="noreferrer" aria-label={`${p.title} website`} title="Website">
                      <GlobeIcon />
                    </a>
                  )}
                  {p.discord && (
                    <a href={p.discord} target="_blank" rel="noreferrer" aria-label={`${p.title} Discord`} title="Discord">
                      <Logo name="discord" size={16} brand={false} />
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} title="GitHub">
                      <Logo name="github" size={16} brand={false} />
                    </a>
                  )}
                </span>
              </div>
              <p>{p.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
