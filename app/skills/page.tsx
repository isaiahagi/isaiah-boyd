import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BrandIcon } from "@/components/brand-icon";
import { PageHead } from "@/components/page-head";
import { skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "Skills",
  description: "Skills I've made for AI agents: Roblox UI, Gorilla Tag style player models and cartoon 3D models.",
  alternates: { canonical: "/skills" },
};

function Art({ art }: { art: (typeof skills)[number]["art"] }) {
  if (art === "roblox") {
    return (
      <span className="art logo" aria-hidden="true">
        <BrandIcon name="roblox" />
      </span>
    );
  }
  const src = art === "gorilla" ? "/showcase/gorilla-front.webp" : "/showcase/taco.webp";
  return (
    <span className={`art ${art}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}

export default function Skills() {
  return (
    <main id="main" className="page">
      <PageHead
        number="03"
        label="Agent skills"
        title="Skills for AI agents"
        intro="Drop one into your agent and it gets noticeably better at a specific job."
      />

      <ul className="cards">
        {skills.map((skill, i) => (
          <li key={skill.name} style={{ "--i": i } as React.CSSProperties}>
            <a className="panel card skill" href={`https://github.com/${skill.repo}`}>
              <Art art={skill.art} />
              <h2>{skill.title}</h2>
              <code>{skill.name}</code>
              <p>{skill.description}</p>
              <span className="more">
                Get the skill <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
