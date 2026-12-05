import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import { BrandIcon } from "@/components/brand-icon";
import { CopyEmail } from "@/components/copy-email";
import { DiscordProfile } from "@/components/discord-profile";
import { PageHead } from "@/components/page-head";
import { links, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Commissions are open. Reach me by email, on X or on Discord.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main id="main" className="page narrow">
      <PageHead
        number="05"
        label="Contact"
        title="Commissions are open"
        intro="Need an app, a website, a game, a model or a 3D asset? Send me a message."
      />

      <ul className="contacts">
        <li className="panel" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="badge" aria-hidden="true">
            <Mail />
          </span>
          <div>
            <h2>Email</h2>
            <p>{site.email}</p>
          </div>
          <p className="actions">
            <a className="button" href={`mailto:${site.email}`}>
              Write to me
            </a>
            <CopyEmail email={site.email} />
          </p>
        </li>
        <li className="panel" style={{ "--i": 1 } as React.CSSProperties}>
          <span className="badge" aria-hidden="true">
            <BrandIcon name="x" />
          </span>
          <div>
            <h2>X</h2>
            <p>@IsaiahSrc</p>
          </div>
          <p className="actions">
            <a className="button ghost" href={links.x}>
              Open X <ArrowUpRight aria-hidden="true" />
            </a>
          </p>
        </li>
        <li className="panel" style={{ "--i": 2 } as React.CSSProperties}>
          <span className="badge" aria-hidden="true">
            <BrandIcon name="discord" />
          </span>
          <div>
            <h2>Discord</h2>
            <p>Live status, straight from my profile</p>
          </div>
          <DiscordProfile />
        </li>
      </ul>
    </main>
  );
}
