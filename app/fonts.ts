import localFont from "next/font/local";
import { Bodoni_Moda, Lora } from "next/font/google";

// Headings. Latin-subset woff2 made from the OFL originals in fonts/cormorant-garamond/source/
// (which are not part of the build). See docs/Design.md, "Typography".
export const cormorant = localFont({
  src: [
    {
      path: "../fonts/cormorant-garamond/CormorantGaramond-Latin-wght.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/cormorant-garamond/CormorantGaramond-Italic-Latin-wght.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

// The hero name only (V2 Phase 01). One weight, latin: about 30 KB, within the 250 KB font budget.
export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-bodoni",
  display: "swap",
});

// Body. next/font/google downloads and self-hosts the files at build time: no runtime CDN request.
export const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
