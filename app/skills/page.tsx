import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { skills, site } from "@/lib/content";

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
      <p>
        <Link href="/">← {site.name}</Link>
      </p>
      <h1>Skills</h1>
      <p>
        Skills I&apos;ve made for Claude and other coding agents, all on GitHub.
      </p>

      <ul className="skills">
        {skills.map(({ title, summary, href, showcase }) => (
          <li key={title} className="skill">
            <a href={href} className="skill-title" target="_blank" rel="noreferrer">
              {title}
            </a>
            <p>{summary}</p>
            {showcase && (
              <div className="showcase">
                {showcase.map(({ src, alt, size }, i) => (
                  <Fragment key={src}>
                    {/* a new size starts a new row, like the README */}
                    {i > 0 && size !== showcase[i - 1].size && <span style={{ flexBasis: "100%" }} />}
                    <a href={src} style={size ? undefined : { width: "100%" }}>
                      <img
                        src={src}
                        alt={alt}
                        width={size}
                        height={size}
                        loading="lazy"
                        style={size ? undefined : { height: "auto", maxWidth: "100%" }}
                      />
                    </a>
                  </Fragment>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <p>More coming soon.</p>
    </main>
  );
}
