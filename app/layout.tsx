import type { Metadata } from "next";
import { cormorant, lora } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Real title and description arrive in Phase 6 (see docs/Content.md).
  title: "Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
