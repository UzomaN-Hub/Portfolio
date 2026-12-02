import { ImageResponse } from "next/og";

export const alt = "Uzoma Nwaiwu, Full-Stack Software Engineer and founder of Tavnit Technologies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#f4f3ef", color: "#111214", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, color: "#4a4c52" }}>SOFTWARE ENGINEER, FULL-STACK</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            Uzoma Nwaiwu<span style={{ color: "#d9541e" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 28, color: "#4a4c52" }}>
            Founder of Tavnit Technologies. Co-Founder of StackWise Solutions.
          </div>
        </div>
        <div style={{ display: "flex", background: "#1c1d21", color: "#ebe8e2", padding: "22px 30px", fontSize: 28, justifyContent: "space-between" }}>
          <span>Next.js. FastAPI. PostgreSQL.</span>
          <span>Nigeria</span>
        </div>
      </div>
    ),
    size,
  );
}
