import type { Metadata } from "next";
import { cormorant, lora } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Description, Open Graph and JSON-LD arrive in Phase 6 (see docs/Content.md).
  title: "Bedantika Mondal · creative developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the intro script sets data-intro on <html> before React hydrates.
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
