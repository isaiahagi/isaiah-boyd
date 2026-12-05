import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page narrow lost">
      <p className="eyebrow">
        <b>404</b> Not found
      </p>
      <h1>Nothing out here but grass</h1>
      <p className="actions">
        <Link className="button" href="/">
          Back home
        </Link>
      </p>
    </main>
  );
}
