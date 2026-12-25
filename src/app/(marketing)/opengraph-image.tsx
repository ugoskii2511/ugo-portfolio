import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_SHORT_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Elite Tech Solutions (ETS): we engineer digital solutions that move businesses forward.";

/// The ETS mark (same drawing as src/app/icon.svg) as a data URI for Satori.
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a7ff9"/><stop offset="0.5" stop-color="#1a4ad6"/><stop offset="1" stop-color="#1035b0"/></linearGradient></defs><path fill="url(#g)" d="M50 0 93.54 25v50L50 100 6.46 75V25z"/><circle cx="50" cy="24.85" r="7.63" fill="#3b8aff" stroke="#fff" stroke-width="3.12"/><path fill="none" stroke="#fff" stroke-width="9.66" stroke-linecap="round" stroke-linejoin="round" d="M27.18 60.8 50 43.4l22.82 17.4M27.18 79.34 50 61.94l22.82 17.4"/></svg>`;
const MARK_SRC = `data:image/svg+xml;base64,${btoa(MARK_SVG)}`;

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
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={MARK_SRC} width={68} height={68} />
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
