import type { CSSProperties } from "react";

/**
 * Real brand marks live in /public/logos (Simple Icons and Lobe Icons, see SOURCES.md).
 * Single-color marks are drawn through a CSS mask so they can take their brand color
 * (or the text color, where the brand color would vanish on the background).
 * Marks that ship with their own colors are shown as plain images.
 */
const own = new Set(["claude", "codex", "antigravity"]);

// null = follow the text color, so it works in both themes
const color: Record<string, string | null> = {
  typescript: "#3178c6",
  javascript: "#f7df1e",
  html5: "#e34f26",
  react: "#61dafb",
  python: "#3776ab",
  css: "#1572b6",
  figma: "#f24e1e",
  photopea: "#18a497",
  cloudflare: "#f38020",
  blender: "#e87d0d",
  discord: "#5865f2",
};

export function Logo({ name, size = 16, className, brand = true }: { name: string; size?: number; className?: string; brand?: boolean }) {
  const src = `/logos/${name}.svg`;

  if (own.has(name)) {
    return <img src={src} alt="" width={size} height={size} className={className} style={{ display: "inline-block", flex: "none" }} />;
  }

  const tint = brand ? (color[name] ?? null) : null;
  const style: CSSProperties = {
    display: "inline-block",
    flex: "none",
    width: size,
    height: size,
    backgroundColor: tint ?? "currentColor",
    WebkitMask: `url(${src}) center / contain no-repeat`,
    mask: `url(${src}) center / contain no-repeat`,
  };
  return <span className={className} style={style} aria-hidden="true" />;
}
