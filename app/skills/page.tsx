import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { DiscordProfile } from "@/components/discord-profile";
import { site, skills } from "@/lib/content";

const title = `Skills · ${site.name}`;
const description = `Skills ${site.name} has made for Claude and other coding agents.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/skills" },
  openGraph: { type: "website", url: "/skills", title, description, images: "/opengraph-image" },
};

export default function Skills() {
  return (
    <main>
      <h2>Skills</h2>
      <p>Skills I&apos;ve made so far, all on GitHub.</p>

      <DiscordProfile />

      <ul>
        {skills.map(({ title, summary, href, showcase }) => (
          <li key={title}>
            <a href={href}>{title}</a>: {summary}
            {showcase && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {showcase.map(({ src, alt, size }, i) => (
                  <Fragment key={src}>
                    {/* a new size starts a new row, like the README */}
                    {i > 0 && size !== showcase[i - 1].size && <span className="basis-full" />}
                    <a href={src} className={size ? undefined : "w-full"}>
                      <img
                        src={src}
                        alt={alt}
                        width={size}
                        height={size}
                        loading="lazy"
                        className={size ? "block" : "block h-auto max-w-full"}
                      />
                    </a>
                  </Fragment>
                ))}
              </div>
            )}
            <hr className="my-6" />
          </li>
        ))}
        <li>Posting more soon!</li>
      </ul>

      <p>
        <Link href="/">Back to {site.name}</Link>
      </p>
    </main>
  );
}
