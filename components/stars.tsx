"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";

/** Live GitHub star count, with a saved number until (or unless) GitHub answers. */
export function Stars({ repo, saved }: { repo: string; saved: number }) {
  const [count, setCount] = useState(saved);

  useEffect(() => {
    fetch(`https://api.github.com/repos/${repo}`)
      .then((res) => (res.ok ? res.json() : undefined))
      .then((body: { stargazers_count?: number } | undefined) => {
        if (typeof body?.stargazers_count === "number") setCount(body.stargazers_count);
      })
      .catch(() => {});
  }, [repo]);

  return (
    <span className="stars">
      <Star aria-hidden="true" />
      {count.toLocaleString("en-US")}
      <span className="sr"> GitHub stars</span>
    </span>
  );
}
