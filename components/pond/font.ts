import { Instrument_Serif } from "next/font/google";

// The name and every heading. One weight; next/font self-hosts it at build time.
export const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
