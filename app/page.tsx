import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FolderGit2, Images, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import { DiscordProfile } from "@/components/discord-profile";
import { Stars } from "@/components/stars";
import { experience, featuredStars, projects, showcase, site, skills } from "@/lib/content";

export default function Home() {
  const job = experience[0];

  return (
    <main id="main" className="home">
      <section className="intro-block" aria-labelledby="name">
        <p className="status">
          <i className="live" aria-hidden="true" />
          Open for commissions
        </p>
        <h1 id="name">{site.name}</h1>
        <p className="roles">
          {site.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </p>
        <p className="summary">{site.summary}</p>
        <p className="actions">
          <Link className="button" href="/showcase">
            Showcase work <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="button ghost" href="/contact">
            Contact me
          </Link>
        </p>
      </section>

      <nav className="menu" aria-label="Sections">
        <Link href="/showcase" className="tile" style={{ "--i": 0 } as React.CSSProperties}>
          <Images aria-hidden="true" />
          <span>
            <strong>Showcase</strong>
            <small>{showcase.length} builds in Blender and Unity</small>
          </span>
          <ArrowUpRight aria-hidden="true" className="go" />
          <span className="thumbs" aria-hidden="true">
            {showcase.slice(0, 3).map((work) => (
              <img key={work.src} src={work.src} alt="" width={work.width} height={work.height} />
            ))}
          </span>
        </Link>
        <Link href="/projects" className="tile" style={{ "--i": 1 } as React.CSSProperties}>
          <FolderGit2 aria-hidden="true" />
          <span>
            <strong>Projects</strong>
            <small>
              {projects[0].name} <Stars repo={projects[0].repo} saved={featuredStars} /> and {projects.length - 1} more
            </small>
          </span>
          <ArrowUpRight aria-hidden="true" className="go" />
        </Link>
        <Link href="/skills" className="tile" style={{ "--i": 2 } as React.CSSProperties}>
          <Sparkles aria-hidden="true" />
          <span>
            <strong>Agent skills</strong>
            <small>{skills.length} skills for AI agents</small>
          </span>
          <ArrowUpRight aria-hidden="true" className="go" />
        </Link>
        <Link href="/resume" className="tile" style={{ "--i": 3 } as React.CSSProperties}>
          <BriefcaseBusiness aria-hidden="true" />
          <span>
            <strong>Resume</strong>
            <small>
              {job.title}, {job.org}
            </small>
          </span>
          <ArrowUpRight aria-hidden="true" className="go" />
        </Link>
        <DiscordProfile />
      </nav>
    </main>
  );
}
