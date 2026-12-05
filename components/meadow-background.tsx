"use client";

import { usePathname } from "next/navigation";

/**
 * The animated night meadow behind every page: a still poster, then the live Unity scene.
 * On the home page it is clear; behind the section pages it is dimmed so text stays readable.
 */
export function MeadowBackground() {
  const home = usePathname() === "/";

  return (
    <div className="meadow" data-view={home ? "home" : "page"} aria-hidden="true">
      <iframe src="/meadow/" title="Night meadow background" tabIndex={-1} />
      <div className="shade" />
    </div>
  );
}
