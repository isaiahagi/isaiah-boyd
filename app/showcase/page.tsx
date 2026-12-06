import type { Metadata } from "next";
import Link from "next/link";
import { Profile } from "@/components/profile";
import { showcase } from "@/lib/content";

export const metadata: Metadata = {
  title: "3D and game work",
  description: "3D models and game environments made with Blender, Unity and AI agents.",
  alternates: { canonical: "/showcase" },
};

export default function Showcase() {
  return (
    <div className="shell">
      <Profile />

      <main id="main" className="content">
        <section>
          <h1>3D and game work</h1>
          <p className="note">
            Models and environments made with Blender, Unity and AI agents. Select an image to open it full size.{" "}
            <Link href="/">Back to the homepage</Link>.
          </p>

          <ul className="gallery">
            {showcase.map((work, i) => (
              <li key={work.src}>
                <figure>
                  <a href={work.src}>
                    <img
                      src={work.src}
                      width={work.width}
                      height={work.height}
                      alt={work.description}
                      loading={i < 2 ? "eager" : "lazy"}
                    />
                  </a>
                  <figcaption>
                    <strong>{work.title}.</strong> {work.description}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
