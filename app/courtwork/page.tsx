import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Courtwork",
  description: "Redacted screenshots.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/courtwork" },
};

const shots = [
  { src: "/courtwork/chat.webp", width: 1307, height: 1026, alt: "Discord chat about someone accused of scamming, names removed" },
  { src: "/courtwork/messages.webp", width: 956, height: 838, alt: "Collage of direct messages, names and pictures removed" },
];

export default function Courtwork() {
  return (
    <main id="main" className="paper">
      <p className="note">
        <Link href="/">Back to the homepage</Link>
      </p>
      <article>
        <h1>Courtwork</h1>
        <p>Names, pictures and other identifying details have been removed. The claims in these screenshots have not been verified.</p>
        {shots.map((shot) => (
          <a key={shot.src} href={shot.src} style={{ display: "block" }}>
            <img {...shot} />
          </a>
        ))}
      </article>
      <footer>© 2026 {site.name}</footer>
    </main>
  );
}
