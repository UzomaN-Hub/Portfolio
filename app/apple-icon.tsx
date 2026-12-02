import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#1c1d21", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <div style={{ color: "#ebe8e2", fontSize: 112, fontWeight: 800, display: "flex" }}>U</div>
        <div style={{ position: "absolute", right: 30, bottom: 30, width: 20, height: 20, borderRadius: 10, background: "#d9541e" }} />
      </div>
    ),
    size,
  );
}
