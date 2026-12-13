import Link from "next/link";
import { Profile } from "@/components/profile";
import { about, contacts, experience, gameDev, languages, publications, site } from "@/lib/content";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.title,
  email: site.email,
  sameAs: contacts.filter((c) => c.href.startsWith("https")).map((c) => c.href),
};

export default function Home() {
  return (
    <div className="shell">
      <Profile />

      <main id="main" className="content">
        <section id="about">
          <h1>
            <span aria-hidden="true">💬</span> About Me
          </h1>
          <p>{about}</p>
        </section>

        <section id="experience">
          <h2>
            <span aria-hidden="true">💻</span> Experience
          </h2>
          <ul className="list">
            {experience.map((job) => (
              <li key={job.org}>
                <em>{job.when}:</em> {job.role}, {job.href ? <a href={job.href}>{job.org}</a> : <strong>{job.org}</strong>}
              </li>
            ))}
          </ul>
        </section>

        <section id="publications">
          <h2>
            <span aria-hidden="true">📝</span> Publications
          </h2>
          <ul className="list">
            {publications.map((paper) => (
              <li key={paper.href}>
                <a className="title" href={paper.href}>
                  {paper.title}
                </a>
                <span className="meta">
                  <b>{site.name}</b> · {paper.meta}
                </span>
                <span className="meta">{paper.summary}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="games">
          <h2>
            <span aria-hidden="true">🎮</span> Game Development
          </h2>
          <ul className="list">
            {gameDev.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="more">
            <Link className="button" href="/showcase">
              View 3D work
            </Link>
          </p>
        </section>

        <section id="languages">
          <h2>
            <span aria-hidden="true">⌨️</span> Languages
          </h2>
          <ul className="inline">
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </section>
      </main>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </div>
  );
}
