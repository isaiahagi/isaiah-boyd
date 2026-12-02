"use client";

import { Dithering } from "@paper-design/shaders-react";
import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed animated sky: a Paper Shaders dither (simplex noise through an 8x8 Bayer matrix)
 * behind the top of every page. On hover a dithered ripple follows the pointer.
 * Everything stands still off-screen, in a hidden tab, or with reduced motion.
 */
const colors = {
  light: { front: "#2457ebd9", back: "#2457ea00" },
  dark: { front: "#7aa2ffb3", back: "#0b1b5000" },
};

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

export function Sky() {
  const ref = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const readTheme = () => setTheme(root.dataset.theme === "light" ? "light" : "dark");
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const el = ref.current;
    if (!el) return () => mo.disconnect();

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let seen = false;
    let fg = !document.hidden;
    let inside = false;

    const sync = () => setLive(seen && fg && !reduce.matches);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    const vis = () => {
      fg = !document.hidden;
      sync();
    };
    document.addEventListener("visibilitychange", vis);
    reduce.addEventListener("change", sync);

    // the sky sits behind the page, so follow the pointer from the window and only react over its dense top part
    const move = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = y >= 0 && y < r.height * 0.55;
      if (now !== inside) {
        inside = now;
        setHover(now);
      }
      if (now && lens.current) lens.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    };
    const leave = () => {
      if (inside) {
        inside = false;
        setHover(false);
      }
    };
    addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);

    return () => {
      mo.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      reduce.removeEventListener("change", sync);
      removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  const c = colors[theme];

  return (
    <div ref={ref} className="sky" aria-hidden="true" data-ready={mounted ? "" : undefined}>
      {mounted && (
        <Dithering
          style={fill}
          colorBack={c.back}
          colorFront={c.front}
          shape="simplex"
          type="8x8"
          size={3}
          scale={0.75}
          speed={live ? 0.22 : 0}
          offsetY={-0.1}
        />
      )}
      <div ref={lens} className="lens" data-on={hover ? "" : undefined}>
        {mounted && (
          <Dithering
            style={fill}
            colorBack={c.back}
            colorFront={c.front}
            shape="ripple"
            type="4x4"
            size={3}
            scale={0.9}
            speed={hover ? 1 : 0}
          />
        )}
      </div>
    </div>
  );
}
