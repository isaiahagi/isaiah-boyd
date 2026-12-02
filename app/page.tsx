import Link from "next/link";
import { DiscordProfile } from "@/components/discord-profile";
import { Greeting } from "@/components/greeting";
import { Logo } from "@/components/logo";
import { Projects } from "@/components/projects";
import { Rows, SectionHead } from "@/components/rows";
import { Arrow } from "@/components/icons";
import { about, craft, links, projects, site, skills, socials, work } from "@/lib/content";

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

const logo = (src: string) => <img className="logo" src={src} alt="" width={16} height={16} />;

const collections = [
  { title: "Projects", note: "Things I've built", href: "/#projects" },
  { title: "Skills", note: "For Claude and coding agents", href: "/skills" },
  { title: "Learn AI", note: "How I use AI to build", href: "/learnai/" },
  { title: "Craft", note: "Tools I use", href: "/#craft" },
];

const social = { GitHub: "github", X: "x", TikTok: "tiktok" } as const;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="identity rise" style={rise(0)}>
          <img className="avatar" src="/img/avatar-mii.webp" alt={site.name} width={56} height={56} />
          <div>
            <Greeting />
            <h1 className="name">{site.name}</h1>
            <p className="role">{site.role}</p>
          </div>
        </div>
        <div className="about rise" style={rise(1)}>
          <p>
            I work on games in Roblox Studio, Unity and Unreal Engine, and build skills, plugins and MCPs like{" "}
            <a className="u" href="https://opcoda.cc">
              <img className="inline-logo" src="/projects/opcoda.svg" alt="" />
              Opcoda
            </a>
            ,{" "}
            <a className="u" href="https://brickyard.ch">
              <img className="inline-logo" src="/projects/brickyard.png" alt="" />
              Brickyard
            </a>{" "}
            and{" "}
            <a className="u" href="https://github.com/isaiahagi/playhead-mcp">
              <img className="inline-logo" src="/projects/playhead.svg" alt="" />
              playhead-mcp
            </a>{" "}
            for people who use AI.
          </p>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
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
            .
          </p>
        </div>
      </section>

      <section className="section rise" style={rise(2)}>
        <SectionHead title="Collections" />
        <Rows items={collections.map((c) => ({ key: c.title, label: c.title, meta: c.note, href: c.href }))} />
      </section>

      <section id="projects" className="section">
        <Projects items={projects} />
      </section>

      <section id="work" className="section">
        <SectionHead title="Experience" />
        <Rows
          items={work.map((w) => ({ key: w.org, label: (
              <>
                {logo(w.logo)}
                {w.org}
              </>
            ), meta: w.title, href: w.href }))}
        />
      </section>

      <section id="skills" className="section">
        <SectionHead
          title="Skills"
          more={
            <Link href="/skills" className="more">
              All skills <Arrow />
            </Link>
          }
        />
        <Rows
          items={skills.map((s) => ({
            key: s.title,
            label: s.title,
            meta: s.tagline,
            href: s.href,
          }))}
        />
      </section>

      <section id="craft" className="section">
        <SectionHead title="Craft" />
        <div className="craft">
          {craft.map(({ group, items }) => (
            <div key={group} className="craft-group">
              <h3>{group}</h3>
              <div className="chips">
                {items.map(({ name, logo }) => (
                  <span key={name} className="chip">
                    <Logo name={logo} size={16} />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="note">Have AI questions? Hit me up on X or Discord.</p>
      </section>

      <section id="contact" className="section">
        <SectionHead title="Elsewhere" />
        <DiscordProfile />
        <Rows
          items={socials.map(({ label, handle, href }) => ({
            key: label,
            label: (
              <>
                <Logo name={social[label as keyof typeof social]} size={16} brand={false} className="logo" />
                {label}
              </>
            ),
            meta: handle,
            href,
          }))}
        />
      </section>
    </main>
  );
}
