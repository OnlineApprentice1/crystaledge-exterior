import { ImageResponse } from "next/og";
import { palette, ogGradients } from "@/lib/palette";

export const runtime = "edge";
export const alt = "CrystalEdge Exterior Cleaning — Professional Pressure Washing in Peterborough";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: ogGradients.background,
        fontFamily: "system-ui",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "40px 60px", borderRadius: "16px",
          background: `${palette.surface2.hex}cc`,
          border: `1px solid ${palette.surface3.hex}`,
        }}>
          <div style={{ fontSize: "24px", color: palette.accent.hex, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
            Peterborough&apos;s Exterior Cleaning Experts
          </div>
          <div style={{ fontSize: "56px", fontWeight: 800, color: palette.textPrimary.hex, textAlign: "center", lineHeight: 1.1, marginBottom: "12px" }}>
            CrystalEdge Exterior Cleaning
          </div>
          <div style={{ fontSize: "24px", color: palette.textSecondary.hex, textAlign: "center" }}>
            Pristine Results. Every Surface. Every Time.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
