import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { PageHead } from "@/components/page-head";

export const metadata: Metadata = {
  title: "Showcase",
  description: "3D models and game environments made with Blender, Unity and AI agents.",
  alternates: { canonical: "/showcase" },
};

export default function Showcase() {
  return (
    <main id="main" className="page">
      <PageHead
        number="01"
        label="Showcase"
        title="Things I've built"
        intro="Cartoon 3D assets, character models and a VR map. Select any piece to see it full size."
      />
      <Gallery />
    </main>
  );
}
