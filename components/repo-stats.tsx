"use client";

import { useEffect, useState } from "react";

type Counts = { stars: number; forks: number };

let pending: Promise<Record<string, Counts>> | undefined;

/** One request for all of my public repositories, shared by every counter on the page. */
function load() {
  pending ??= fetch("https://api.github.com/users/isaiahagi/repos?per_page=100")
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .then((repos: { full_name: string; stargazers_count: number; forks_count: number }[]) =>
      Object.fromEntries(
        repos.map((repo) => [repo.full_name.toLowerCase(), { stars: repo.stargazers_count, forks: repo.forks_count }]),
      ),
    )
    .catch(() => ({}));
  return pending;
}

const plural = (n: number, word: string) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;

/** GitHub stars and forks. Shows the saved numbers until GitHub answers, and keeps them if it does not. */
export function RepoStats({ repo, stars, forks }: { repo: string; stars: number; forks: number }) {
  const [counts, setCounts] = useState<Counts>({ stars, forks });

  useEffect(() => {
    let live = true;
    load().then((all) => {
      const fresh = all[repo.toLowerCase()];
      if (live && fresh) setCounts(fresh);
    });
    return () => {
      live = false;
    };
  }, [repo]);

  return (
    <span className="stats">
      {plural(counts.stars, "star")} · {plural(counts.forks, "fork")}
    </span>
  );
}
