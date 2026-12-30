import { Work } from "@/components/work";
import { about, contacts, experience, site, stack } from "@/lib/content";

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
    <main id="main">
      <section id="home" className="home">
        <div className="poster">
          <img src="/img/mewtwo.webp" width={1200} height={646} alt="" fetchPriority="high" />
        </div>
        <h1>{site.name}</h1>
        <p>{site.title}</p>
        <ul className="social">
          {contacts.map((item) => (
            <li key={item.label}>
              <a href={item.href} aria-label={`${item.label}: ${item.handle}`} title={item.handle}>
                <i className="ico" style={{ "--ico": `url(/logos/${item.icon}.svg)` } as React.CSSProperties} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="work" aria-label="Work">
        <Work />
      </section>

      <section id="about" className="about">
        <h2>About me</h2>
        <p>{about}</p>
        <dl className="facts">
          {experience.map((job) => (
            <div key={job.org} style={{ display: "contents" }}>
              <dt>{job.when}</dt>
              <dd>
                <b>{job.href ? <a href={job.href}>{job.org}</a> : job.org}</b>
                {job.role}
              </dd>
            </div>
          ))}
          <dt>Stack</dt>
          <dd>{stack.map((item) => (item.note ? `${item.name} (${item.note})` : item.name)).join(", ")}</dd>
          <dt>Contact</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
        </dl>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </main>
  );
}
