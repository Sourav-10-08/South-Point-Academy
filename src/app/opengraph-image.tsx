import { ImageResponse } from "next/og";
import { SCHOOL } from "@/lib/constants";

export const alt = `${SCHOOL.name} — ${SCHOOL.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0F172A 0%, #1e3a8a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: 20,
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
            }}
          >
            🎓
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: "#F59E0B",
              letterSpacing: 1,
            }}
          >
            Admissions Open 2026-27
          </div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
          {SCHOOL.name}
        </div>
        <div style={{ fontSize: 38, marginTop: 20, color: "#cbd5e1" }}>
          {SCHOOL.tagline}
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#94a3b8" }}>
          {SCHOOL.address.full}
        </div>
      </div>
    ),
    { ...size }
  );
}
