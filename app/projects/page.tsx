import { ArrowUpRight, AudioLines, Mic, Star } from "lucide-react";
import type { Metadata } from "next";
import { BrandIcon } from "@/components/brand-icon";
import { PageHead } from "@/components/page-head";
import { Stars } from "@/components/stars";
import { featuredStars, projects, type Project } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "roblox-ai, peak-rust, whiplash and openspeech: open source projects on GitHub.",
  alternates: { canonical: "/projects" },
};

function ProjectIcon({ icon }: { icon: Project["icon"] }) {
  return (
    <span className="badge" aria-hidden="true">
      {icon === "roblox" && <BrandIcon name="roblox" />}
      {icon === "rust" && <BrandIcon name="rust" />}
      {icon === "sound" && <AudioLines />}
      {icon === "voice" && <Mic />}
    </span>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <main id="main" className="page">
      <PageHead
        number="02"
        label="Projects"
        title="Open source"
        intro="Tools for AI agents, a UI library and a voice model. Everything lives on GitHub."
      />

      <article className="panel feature">
        <div className="feature-copy">
          <ProjectIcon icon={featured.icon} />
          <h2>{featured.name}</h2>
          <p>{featured.description}</p>
          <ul className="chips">
            <li>{featured.language}</li>
            {featured.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <p className="actions">
            <a className="button" href={`https://github.com/${featured.repo}`}>
              <Star aria-hidden="true" /> Star on GitHub
            </a>
          </p>
        </div>
        <p className="scoreboard">
          <Stars repo={featured.repo} saved={featuredStars} />
          <small>stars on GitHub</small>
        </p>
      </article>

      <ul className="cards">
        {rest.map((project, i) => (
          <li key={project.name} style={{ "--i": i + 1 } as React.CSSProperties}>
            <a className="panel card" href={`https://github.com/${project.repo}`}>
              <span className="card-top">
                <ProjectIcon icon={project.icon} />
                {project.status && <span className="flag">{project.status}</span>}
              </span>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <ul className="chips">
                <li>{project.language}</li>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className="more">
                View on GitHub <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
