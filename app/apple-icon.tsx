import { ImageResponse } from "next/og";
import { LOTUS } from "@/components/illustrations/lotus";
import { PALETTE } from "@/lib/palette";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// ImageResponse can't read CSS variables: palette values from lib/palette.ts (light theme: Rose, Maroon).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: PALETTE.rose }}>
        <svg width="132" height="106" viewBox="0 0 120 96">
          <path d={LOTUS} fill="none" stroke={PALETTE.maroon} strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
