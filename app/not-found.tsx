import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1 className="page-title">Page not found</h1>
      <p className="about" style={{ color: "var(--muted)", fontSize: 16 }}>
        That page doesn&apos;t exist.{" "}
        <Link href="/" className="u">
          Back home
        </Link>
      </p>
    </main>
  );
}
