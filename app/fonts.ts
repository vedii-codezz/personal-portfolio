import localFont from "next/font/local";

// Public-site fonts only. Burgundia is personal-use-only and is loaded in
// app/type-specimen/page.dev.tsx, which exists only under `next dev`.

export const samarkan = localFont({
  src: "../public/fonts/samarkan/SAMAN___.ttf",
  weight: "400",
  variable: "--font-samarkan",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const cormorant = localFont({
  src: [
    {
      path: "../public/fonts/cormorant-garamond/CormorantGaramond-VariableFont_wght.ttf",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond/CormorantGaramond-Italic-VariableFont_wght.ttf",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
