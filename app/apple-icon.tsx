import { ImageResponse } from "next/og";
import { LOTUS } from "@/components/illustrations/lotus";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Palette hex (ImageResponse can't read Tailwind tokens): Ivory Bloom, Wineblossom.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFF0F5" }}>
        <svg width="132" height="106" viewBox="0 0 120 96">
          <path d={LOTUS} fill="none" stroke="#621841" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
