"use client";

import { useEffect, useState } from "react";

const hellos = ["Hello", "Hola", "Bonjour", "こんにちは", "Olá", "Hallo", "नमस्ते"];

/** Cycles through a few languages; stands still with reduced motion. */
export function Greeting() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % hellos.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="greeting" aria-label="Hello">
      <span key={i} aria-hidden="true">
        {hellos[i]}
      </span>
    </div>
  );
}
