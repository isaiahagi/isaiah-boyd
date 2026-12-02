import type { Metadata } from "next";
import { Fragment } from "react";
import { Arrow } from "@/components/icons";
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
      <h1 className="page-title rise">Skills</h1>
      <p className="about rise" style={{ "--i": 1, color: "var(--muted)", fontSize: 14.5 } as React.CSSProperties}>
        Skills I&apos;ve made for Claude and other coding agents, all on GitHub.
      </p>

      <ul className="section rise" style={{ "--i": 2 } as React.CSSProperties}>
        {skills.map(({ title, summary, href, showcase }) => (
          <li key={title} className="skill">
            <a href={href} className="skill-title u" target="_blank" rel="noreferrer">
              {title}
              <Arrow style={{ marginLeft: 6 }} />
            </a>
            <p className="skill-sum">{summary}</p>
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
      <p className="note">More coming soon.</p>
    </main>
  );
}
