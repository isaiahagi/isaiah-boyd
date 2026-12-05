/** Remounts on every navigation, which replays the page's entrance animation. */
export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="enter">{children}</div>;
}
