import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_SHORT_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Elite Tech Solutions (ETS): we engineer digital solutions that move businesses forward.";

export default function OpengraphImage() {
  const line = "rgba(160,180,255,0.07)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#050a17",
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px), radial-gradient(circle at 88% 8%, rgba(45,88,232,0.45), transparent 48%)`,
          backgroundSize: "56px 56px, 56px 56px, 100% 100%",
          color: "#eef1f8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 15,
              background: "linear-gradient(135deg, #3a63f0, #1c3cb8)",
              display: "flex",
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", left: 18, top: 16, width: 6, height: 32, background: "#fff" }} />
            <div style={{ position: "absolute", left: 18, top: 16, width: 28, height: 6, background: "#fff" }} />
            <div style={{ position: "absolute", left: 18, top: 29, width: 20, height: 6, background: "#fff" }} />
            <div style={{ position: "absolute", left: 41, top: 29, width: 5, height: 6, background: "#9fb6ff" }} />
            <div style={{ position: "absolute", left: 18, top: 42, width: 28, height: 6, background: "#fff" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>{SITE_NAME}</div>
            <div style={{ fontSize: 18, color: "#86a2ff", letterSpacing: 4, marginTop: 4, display: "flex" }}>{`${SITE_SHORT_NAME} · TECHNOLOGY COMPANY`}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04, maxWidth: 1000 }}>
            We engineer digital solutions that move businesses forward.
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#99a3bb" }}>{SITE_TAGLINE}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
