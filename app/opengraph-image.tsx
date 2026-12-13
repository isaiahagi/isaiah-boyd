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
          background: "#061225",
          color: "#eef4ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, lineHeight: 1.1 }}>{site.name}</div>
        <div style={{ marginTop: 28, fontSize: 38, lineHeight: 1.35, color: "#a9bddb" }}>{site.title}</div>
        <div style={{ marginTop: 56, width: 96, height: 3, background: "#7fb8ff" }} />
        <div style={{ marginTop: 24, fontSize: 30, color: "#7fb8ff" }}>isaiahboyd.xyz</div>
      </div>
    ),
    size,
  );
}
