import Link from "next/link";
import { Profile } from "@/components/profile";

export default function NotFound() {
  return (
    <div className="shell">
      <Profile />
      <main id="main" className="content">
        <section>
          <h1>Page not found</h1>
          <p>
            There is nothing at this address. <Link href="/">Return to the homepage</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
