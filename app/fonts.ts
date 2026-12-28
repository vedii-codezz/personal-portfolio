import { Instrument_Serif, Lora } from "next/font/google";

// next/font/google downloads and self-hosts the files at build time: no runtime CDN request.
// The name and every heading. One weight.
export const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

// Body.
export const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
