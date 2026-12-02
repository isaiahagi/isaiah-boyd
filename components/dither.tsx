"use client";

import { useEffect, useRef } from "react";

const CELL = 6; // css px per dither cell
const DOT = 4; // css px drawn inside each cell, so cells read as dots
const FPS = 20;

// 4x4 Bayer matrix, normalized to 0..1
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);

function field(nx: number, ny: number, t: number) {
  const v =
    Math.sin(nx * 6.2 + t * 0.32) * 0.5 +
    Math.sin(ny * 5.1 - t * 0.26 + nx * 3.4) * 0.5 +
    Math.sin((nx + ny) * 9.5 + t * 0.21) * 0.25;
  return (v + 1.25) / 2.5;
}

/** Slowly drifting ordered-dither gradient behind the header. */
export function Dither() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let dpr = 1;
    let color = "109,143,240";
    let raf = 0;
    let last = 0;
    let t = 0;

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--dither").trim() || color;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${color})`;
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      ctx.beginPath();
      for (let y = 0; y < rows; y++) {
        const ny = y / rows;
        const fall = Math.pow(1 - ny, 2.2);
        for (let x = 0; x < cols; x++) {
          const nx = x / cols;
          const swell = 0.5 + 0.5 * Math.sin(nx * Math.PI);
          const v = field(nx, ny, t) * fall * (0.4 + 0.6 * swell) * 1.05;
          if (v > BAYER[(y & 3) * 4 + (x & 3)]) ctx.rect(x * CELL, y * CELL, DOT, DOT);
        }
      }
      ctx.fill();
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - last < 1000 / FPS) return;
      last = now;
      t = now / 1000;
      draw();
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        t = 4;
        draw();
      } else {
        raf = requestAnimationFrame(loop);
      }
    };

    readColor();
    resize();
    start();

    const onResize = () => {
      resize();
      start();
    };
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", start);
    // redraw in the new color when the theme flips
    const mo = new MutationObserver(() => {
      readColor();
      if (reduce.matches) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", start);
      mo.disconnect();
    };
  }, []);

  return (
    <div className="dither" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
