import { links, site } from "@/lib/content";

const reach = [
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
  { label: "X", href: links.x, icon: "x" },
  { label: "GitHub", href: links.github, icon: "github" },
  { label: "Discord", href: links.discord, icon: "discord" },
];

/** The left column: photo, name, title and links. */
export function Profile() {
  return (
    <aside className="profile">
      <img
        className="avatar"
        src="/img/profile.png"
        width={400}
        height={400}
        alt="Isaiah Boyd's profile picture, a sleeping orange kitten"
      />
      <p className="name">{site.name}</p>
      <p className="role">{site.title}</p>
      <ul className="reach">
        {reach.map((item) => (
          <li key={item.label}>
            <a href={item.href}>
              <i className="ico" style={{ "--ico": `url(/logos/${item.icon}.svg)` } as React.CSSProperties} aria-hidden="true" />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
