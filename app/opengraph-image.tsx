import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOTUS } from "@/components/illustrations/lotus";
import { site } from "@/content/site";

export const alt = `${site.fullName}, creative developer. A lotus line drawing beside the name.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cached so the image is prerendered at build (Cache Components treats file reads as dynamic).
// Static TTF: the image renderer can't read woff2 or variable fonts.
async function cormorantSemiBold() {
  "use cache";
  return new Uint8Array(await readFile(join(process.cwd(), "fonts/cormorant-garamond/source/static/CormorantGaramond-SemiBold.ttf")));
}

// Palette hex (ImageResponse can't read Tailwind tokens): Ivory Bloom, Wineblossom, Petal Dust, Powder Rose, Amaranth.
export default async function OpengraphImage() {
  const cormorant = (await cormorantSemiBold()).buffer as ArrayBuffer;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 96px", background: "#FFF0F5" }}>
        <svg width="300" height="240" viewBox="0 0 120 96">
          <path d={LOTUS} fill="#E2A6BA" fillOpacity="0.3" stroke="#B65A7C" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Cormorant" }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, color: "#621841" }}>{site.fullName}</div>
          <div style={{ marginTop: 20, fontSize: 44, color: "#933B5B" }}>{site.nameLine}</div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#621841" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: cormorant, weight: 600 }] },
  );
}
