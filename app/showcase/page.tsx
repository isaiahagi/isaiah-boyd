import type { Metadata } from "next";
import { Work } from "@/components/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Real-time effects, 3D models and game environments made in Blender and Unity.",
  alternates: { canonical: "/showcase" },
};

/** The homepage's work section on its own, so links to /showcase keep working. */
export default function Showcase() {
  return (
    <main id="main" className="work">
      <h1 className="sr">Work</h1>
      <Work />
    </main>
  );
}
