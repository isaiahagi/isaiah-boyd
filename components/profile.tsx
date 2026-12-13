import { Avatar } from "@/components/avatar";
import { contacts, site } from "@/lib/content";

/** The left column: Discord avatar, name, title and contact links. */
export function Profile() {
  return (
    <aside className="profile">
      <Avatar />
      <p className="name">{site.name}</p>
      <p className="role">{site.title}</p>
      <ul className="reach">
        {contacts.map((item) => (
          <li key={item.label}>
            <a href={item.href}>
              <i className="ico" style={{ "--ico": `url(/logos/${item.icon}.svg)` } as React.CSSProperties} aria-hidden="true" />
              {/* the icon names the platform on screen; this says it to screen readers */}
              <span className="sr">{item.label}: </span>
              <span className="handle">{item.handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
