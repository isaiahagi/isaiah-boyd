import Link from "next/link";
import { Contributions } from "@/components/contributions";
import { HeroIdentity } from "@/components/discord-profile";
import { languages, links, projects, site, socials, tools, work, workedOn } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <header className="identity">
        <HeroIdentity />
      </header>

      <p>
        <strong>Open for commissions!</strong> I&apos;m a software developer, AI engineer and independent AI researcher
        based in {site.location}. I&apos;m currently open to commissions, freelance work and development opportunities.
      </p>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        {socials.map(({ label, href }) => (
          <span key={label}>
            {" · "}
            <a href={href}>{label}</a>
          </span>
        ))}
        {" · "}
        <a href={links.discord}>Discord</a>
      </p>

      <h2>Experience</h2>
      <ul>
        {work.map((w) => (
          <li key={w.org}>
            <a href={w.href}>{w.org}</a>: {w.title}
          </li>
        ))}
      </ul>

      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.title}>
            <a href={p.site ?? p.repo}>{p.title}</a>: {p.summary}
            {p.site && p.repo && (
              <>
                {" "}
                (<a href={p.repo}>code</a>)
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>What I&apos;ve worked on</h2>
      <ul>
        {workedOn.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Skills</h2>
      <ul>
        <li>Languages and frameworks: {languages.join(", ")}</li>
        <li>Tools: {tools.join(", ")}</li>
      </ul>

      <h2>GitHub contributions</h2>
      <Contributions />

      <h2>More</h2>
      <ul>
        <li>
          <Link href="/skills">Skills I&apos;ve made for AI agents</Link>
        </li>
        <li>
          <a href="/learnai/">Learn AI: how I use AI to build</a>
        </li>
      </ul>
    </main>
  );
}
