const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About me" },
];

/** The menu at the top of the page. It scrolls away with it, so it never covers the work. */
export function Dock() {
  return (
    <nav className="dock" aria-label="Main">
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
