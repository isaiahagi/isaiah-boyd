"use client";

import { useState } from "react";
import type { Project } from "@/lib/content";

const Tile = ({ title }: { title: string }) => (
  <span className="mono-tile" aria-hidden="true">
    {title[0].toUpperCase()}
  </span>
);

const Links = ({ links }: { links: Project["links"] }) => (
  <div className="card-links">
    {links.map((l) => (
      <a key={l.href} href={l.href}>
        {l.label}
        <span className="arrow">↗</span>
      </a>
    ))}
  </div>
);

export function Projects({ items }: { items: Project[] }) {
  const [view, setView] = useState<"list" | "grid">("list");

  return (
    <>
      <div className="eyebrow">
        <span>Projects</span>
        <div className="seg" role="group" aria-label="Project layout">
          {(["list", "grid"] as const).map((v) => (
            <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
              {v === "list" ? "List" : "Grid"}
            </button>
          ))}
        </div>
      </div>

      {view === "list" ? (
        <ul className="proj-list">
          {items.map(({ title, summary, links }) => (
            <li key={title} className="card">
              <Tile title={title} />
              <div className="card-body">
                <span className="card-title">{title}</span>
                <p className="card-sum">{summary}</p>
              </div>
              <Links links={links} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="proj-grid">
          {items.map(({ title, summary, tag, links }) => (
            <li key={title} className="card">
              <div className="card-head">
                <Tile title={title} />
                <span className="card-title">{title}</span>
                <span className="tag">{tag}</span>
              </div>
              <p className="card-sum">{summary}</p>
              <Links links={links} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
