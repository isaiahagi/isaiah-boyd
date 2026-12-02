import Link from "next/link";
import { DiscordProfile } from "@/components/discord-profile";
import { Projects } from "@/components/projects";
import { about, craft, links, projects, site, socials, work } from "@/lib/content";

const collections = [
  { title: "Projects", note: "Things I've built", href: "/#projects" },
  { title: "Skills", note: "For Claude and coding agents", href: "/skills" },
  { title: "Learn AI", note: "How I use AI to build", href: "/learnai/" },
  { title: "Craft", note: "Tools I use", href: "/#craft" },
];

export default function Home() {
  return (
    <main>
      <header className="hero rise" style={{ "--i": 0 } as React.CSSProperties}>
        <img className="avatar" src="/img/avatar-mii.webp" alt={`${site.name}`} width={72} height={72} />
        <div>
          <div className="hello">Hello</div>
          <h1 className="name">{site.name}</h1>
          <div className="role">{site.role}</div>
        </div>
      </header>

      <p className="lede rise" style={{ "--i": 1 } as React.CSSProperties}>
        I work on games in Roblox Studio, Unity and Unreal Engine, and build skills, plugins and MCPs like{" "}
        <a className="u" href="https://opcoda.cc">
          Opcoda
        </a>
        ,{" "}
        <a className="u" href="https://brickyard.ch">
          Brickyard
        </a>{" "}
        and{" "}
        <a className="u" href="https://github.com/isaiahagi/playhead-mcp">
          playhead-mcp
        </a>{" "}
        for people who use AI.
      </p>
      <p className="lede rise" style={{ "--i": 2 } as React.CSSProperties}>
        You can reach me on{" "}
        <a className="u" href={links.github}>
          GitHub
        </a>
        ,{" "}
        <a className="u" href={links.x}>
          X
        </a>{" "}
        or{" "}
        <a className="u" href={links.discord}>
          Discord
        </a>
        . Questions about AI are always welcome.
      </p>

      <section className="section rise" style={{ "--i": 3 } as React.CSSProperties}>
        <div className="eyebrow">
          <span>Collections</span>
        </div>
        <ul className="rows">
          {collections.map(({ title, note, href }) => (
            <li key={title}>
              <Link href={href} className="row">
                <span className="row-title">{title}</span>
                <span className="row-note">
                  {note}
                  <span className="arrow">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="section">
        <Projects items={projects} />
      </section>

      <section id="work" className="section">
        <div className="eyebrow">
          <span>Experience</span>
        </div>
        <ul className="rows">
          {work.map(({ org, title, href }) => (
            <li key={org}>
              <a href={href} className="row">
                <span className="row-title">{org}</span>
                <span className="row-note">
                  {title}
                  <span className="arrow">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="section">
        <div className="eyebrow">
          <span>About</span>
        </div>
        {about.map((p, i) => (
          <p key={p} className="lede" style={{ fontSize: 16, marginTop: i ? 14 : 0, color: "var(--muted)" }}>
            {p}
          </p>
        ))}
      </section>

      <section id="craft" className="section">
        <div className="eyebrow">
          <span>Craft</span>
        </div>
        <div className="craft">
          {craft.map(({ group, items }) => (
            <div key={group} className="craft-group">
              <span className="craft-label">{group}</span>
              <div className="chips">
                {items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="note">Have AI questions? Hit me up on X or Discord.</p>
      </section>

      <section id="contact" className="section">
        <div className="eyebrow">
          <span>Elsewhere</span>
        </div>
        <DiscordProfile />
        <ul className="rows" style={{ marginTop: 20 }}>
          {socials.map(({ label, handle, href }) => (
            <li key={label}>
              <a href={href} className="row">
                <span className="row-title">{label}</span>
                <span className="row-note">
                  {handle}
                  <span className="arrow">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
