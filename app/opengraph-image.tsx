import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const dynamic = "force-static";
export const alt = `${site.name}: ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 120px",
          background: "#000000",
          color: "#f5f0f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, lineHeight: 1.1 }}>{site.name}</div>
        <div style={{ marginTop: 28, fontSize: 38, lineHeight: 1.35, color: "#b3a7b0" }}>{site.title}</div>
        <div style={{ marginTop: 56, width: 96, height: 8, borderRadius: 4, background: "#95608a" }} />
        <div style={{ marginTop: 24, fontSize: 30, color: "#cfa0c5" }}>isaiahboyd.xyz</div>
      </div>
    ),
    size,
  );
}
