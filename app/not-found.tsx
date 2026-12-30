import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="plain">
      <section>
        <h1>Page not found</h1>
        <p className="note">There is nothing at this address.</p>
        <div className="actions">
          <Link className="button" href="/">
            Go to the homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
