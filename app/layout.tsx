import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // Real title and description arrive in Phase 6 (see docs/Content.md).
  title: "Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
