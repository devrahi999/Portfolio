import { ImageResponse } from "next/og";

export const alt =
  "Rahi Rahman — Independent Software Developer. Building the Future of Development.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          background: "#09090B",
          padding: "64px 72px",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle telemetry rings */}
        <div
          style={{
            position: "absolute",
            right: -170,
            top: -140,
            width: 620,
            height: 620,
            borderRadius: 999,
            border: "1px solid rgba(16, 185, 129, 0.28)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -70,
            top: -40,
            width: 420,
            height: 420,
            borderRadius: 999,
            border: "1px solid rgba(16, 185, 129, 0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 78,
            top: 108,
            width: 14,
            height: 14,
            borderRadius: 999,
            background: "#10B981",
          }}
        />

        {/* Top brand row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: -1.5,
            }}
          >
            RAHI
            <span style={{ color: "#10B981" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#8E9299",
            }}
          >
            Portfolio / 2026
          </div>
        </div>

        {/* Main statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 920,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -4.2,
            }}
          >
            <span>Building the Future of Development</span>
            <span style={{ color: "#10B981" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 27,
              lineHeight: 1.4,
              color: "#A1A1AA",
            }}
          >
            Independent Software Developer · Android · Flutter · Next.js
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderTop: "1px solid #222428",
            paddingTop: 26,
            fontSize: 22,
          }}
        >
          <span style={{ color: "#10B981", fontWeight: 600 }}>
            rahirahman.site
          </span>
          <span style={{ color: "#8E9299" }}>
            Pabna, Bangladesh · GMT+6
          </span>
        </div>
      </div>
    ),
    size,
  );
}
