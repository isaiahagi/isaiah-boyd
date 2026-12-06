import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Markdown } from "@/lib/markdown";
import { paperInfo, site } from "@/lib/content";

const title = "Why Small AI Models Are Slow on Ordinary CPUs: A Memory Bandwidth Study";
const description =
  "A memory-bandwidth ceiling on token generation speed, measured on a Ryzen 7 5700G with DDR4-3200: about 38 to 42 GB/s, which caps dense 2 to 4 GB models at roughly 10 to 20 tokens per second.";

export const metadata: Metadata = {
  title: "Research",
  description,
  alternates: { canonical: "/research" },
  openGraph: { type: "article", url: "/research", title, description },
};

const source = readFileSync(join(process.cwd(), "content", "memory-bandwidth-study.md"), "utf8");

const article = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: title,
  author: { "@type": "Person", name: site.name, url: site.url },
  datePublished: "2026-12",
  url: `${site.url}/research`,
  description,
};

export default function Research() {
  return (
    <main id="main" className="paper">
      <p className="note">
        <Link href="/">Back to the homepage</Link> · {paperInfo.note}{" "}
        <a href={`https://github.com/${paperInfo.repo}/blob/main/papers/01-memory-bandwidth-limits.md`}>Markdown source</a>
      </p>
      <article>
        <Markdown source={source} />
      </article>
      <footer>© 2026 {site.name}</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    </main>
  );
}
