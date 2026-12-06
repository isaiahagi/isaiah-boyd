import Link from "next/link";
import { Profile } from "@/components/profile";
import { RepoStats } from "@/components/repo-stats";
import { about, experience, interests, links, paperInfo, papers, projects, site, tools } from "@/lib/content";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.title,
  email: site.email,
  sameAs: [links.github, links.x],
};

const paperUrl = (file: string) => `https://github.com/${paperInfo.repo}/blob/main/papers/${file}`;

export default function Home() {
  return (
    <div className="shell">
      <Profile />

      <main id="main" className="content">
        <section id="about">
          <h1>About</h1>
          <ul className="list">
            {about.map((paragraph) => (
              <li key={paragraph}>{paragraph}</li>
            ))}
          </ul>
        </section>

        <section id="interests">
          <h2>Research interests</h2>
          <ul className="list">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </section>

        <section id="papers">
          <h2>Research papers</h2>
          <p className="note">{paperInfo.note}</p>
          <ul className="list">
            {papers.map((paper, i) => (
              <li key={paper.file}>
                <a className="title" href={paperUrl(paper.file)}>
                  {paper.title}
                </a>
                <span className="meta">
                  [{i + 1}] Technical report, {paperInfo.date}
                </span>
                <span className="text">{paper.summary}</span>
                <span className="links">
                  {paper.page ? <Link href={paper.page}>Read the paper</Link> : <a href={paperUrl(paper.file)}>Paper</a>}
                  <a href={`https://github.com/${paperInfo.repo}`}>Code and data</a>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects">
          <h2>Selected research &amp; projects</h2>
          <ul className="list">
            {projects.map((project) => (
              <li key={project.repo}>
                <a className="title" href={`https://github.com/${project.repo}`}>
                  {project.name}
                </a>
                <span className="meta">
                  {project.language} · <RepoStats repo={project.repo} stars={project.stars} forks={project.forks} />
                </span>
                <span className="text">{project.description}</span>
                <span className="text">
                  <b>Status:</b> {project.status}
                </span>
                <span className="links">
                  <a href={`https://github.com/${project.repo}`}>GitHub</a>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="tools">
          <h2>Open-source tools</h2>
          <ul className="list">
            {tools.map((tool) => (
              <li key={tool.repo}>
                <a className="title" href={`https://github.com/${tool.repo}`}>
                  {tool.name}
                </a>
                <span className="meta">
                  <RepoStats repo={tool.repo} stars={tool.stars} forks={tool.forks} />
                </span>
                <span className="text">
                  {tool.description}
                  {tool.href && (
                    <>
                      {" "}
                      <a href={tool.href}>Open the {tool.hrefLabel}</a>.
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ul className="list">
            {experience.map((job) => (
              <li key={job.org}>
                {job.when && <em>{job.when}: </em>}
                {job.role}, {job.org}. <a href={job.href}>{job.linkLabel}</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="work">
          <h2>3D and game work</h2>
          <ul className="list">
            <li>
              Models and environments made with Blender and Unity. <Link href="/showcase">View the gallery</Link>.
            </li>
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <ul className="list">
            <li>
              For questions about the research, reproducing or comparing benchmark results, or collaboration, write to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </li>
            <li>
              Also on <a href={links.github}>GitHub</a>, <a href={links.x}>X</a> (@IsaiahSrc) and{" "}
              <a href={links.discord}>Discord</a>.
            </li>
          </ul>
        </section>

        <footer>© 2026 {site.name}</footer>
      </main>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </div>
  );
}
