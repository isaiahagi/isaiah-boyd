"use client";

import { FileText, FolderGit2, House, Images, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/content";

export const pages = [
  { href: "/", label: "Home", icon: House },
  { href: "/showcase", label: "Showcase", icon: Images },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/skills", label: "Skills", icon: Sparkles },
  { href: "/resume", label: "Resume", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
];

/** Top bar on wide screens; on phones the same tabs become a bar along the bottom. */
export function Nav() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number }>();
  const [scrolled, setScrolled] = useState(false);

  // the bar only needs a backdrop once content is passing under it
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 8);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);

  // slide the highlight under the current tab
  useLayoutEffect(() => {
    const place = () => {
      const tab = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
      setPill(tab ? { left: tab.offsetLeft, width: tab.offsetWidth } : undefined);
    };
    place();
    const observer = new ResizeObserver(place);
    if (list.current) observer.observe(list.current);
    document.fonts.ready.then(place);
    return () => observer.disconnect();
  }, [path]);

  return (
    <header className="bar" data-scrolled={scrolled || undefined}>
      <Link className="brand" href="/">
        <span className="mark" aria-hidden="true">
          IB
        </span>
        {site.name}
      </Link>

      <nav aria-label="Main">
        <ul ref={list}>
          {pill && <li className="pill" aria-hidden="true" style={{ width: pill.width, translate: `${pill.left}px 0` }} />}
          {pages.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} aria-current={path === href ? "page" : undefined}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Link className="hire" href="/contact">
        <i className="live" aria-hidden="true" />
        Hire me
      </Link>
    </header>
  );
}
