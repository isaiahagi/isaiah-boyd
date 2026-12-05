import { ArrowUpRight, Hash, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BrandIcon } from "@/components/brand-icon";
import { experience, links, projects, site, skills, stack } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, projects and stack. AI engineer, AI researcher and developer, open for commissions.",
  alternates: { canonical: "/resume" },
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="block">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <main id="main" className="page narrow">
      <article className="panel sheet">
        <header className="sheet-head">
          <div>
            <p className="eyebrow">
              <b>04</b> Resume
            </p>
            <h1>{site.name}</h1>
            <p className="roles">
              {site.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </p>
          </div>
          <ul className="reach">
            <li>
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={links.x}>
                <BrandIcon name="x" /> @IsaiahSrc
              </a>
            </li>
            <li>
              <a href={links.discord}>
                <MessageCircle aria-hidden="true" /> Discord
              </a>
            </li>
            <li>
              <a href={links.github}>
                <BrandIcon name="github" /> isaiahagi
              </a>
            </li>
          </ul>
        </header>

        <Block title="Summary">
          <p className="lead">{site.summary}</p>
        </Block>

        <Block title="Experience">
          <ul className="jobs">
            {experience.map((job) => (
              <li key={job.org}>
                <img src={job.logo} alt="" width={44} height={44} />
                <div>
                  <h3>{job.org}</h3>
                  <p>{job.title}</p>
                  <a href={job.href}>
                    {job.linkLabel} <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
                {job.when && <span className="when">{job.when}</span>}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Projects">
          <ul className="lines">
            {projects.map((project) => (
              <li key={project.name}>
                <a href={`https://github.com/${project.repo}`}>{project.name}</a>
                <span>
                  {project.tags[0]}
                  {project.status ? `, ${project.status.toLowerCase()}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Agent skills">
          <ul className="lines">
            {skills.map((skill) => (
              <li key={skill.name}>
                <a href={`https://github.com/${skill.repo}`}>{skill.name}</a>
                <span>{skill.title}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Stack">
          <ul className="stack">
            {stack.map((tool) => (
              <li key={tool.name}>
                {tool.logo ? <BrandIcon name={tool.logo} /> : <Hash aria-hidden="true" />}
                {tool.name}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Availability">
          <p className="lead">
            <i className="live" aria-hidden="true" /> Open for commissions.
          </p>
          <p className="actions">
            <Link className="button" href="/contact">
              Contact me
            </Link>
          </p>
        </Block>
      </article>
    </main>
  );
}
