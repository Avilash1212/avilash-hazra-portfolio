import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 80, borderBottom: "16px solid #4a3aea" }}>
        <div style={{ display: "flex", fontSize: 32, color: "#666672" }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 80, lineHeight: 1.08, letterSpacing: -3, color: "#0e0e14", maxWidth: 980 }}>{site.headline}</div>
        <div style={{ display: "flex", fontSize: 32, color: "#0e0e14" }}>{site.role}</div>
      </div>
    ),
    size,
  );
}
