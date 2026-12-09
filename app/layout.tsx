import type { Metadata } from "next";
import { site } from "@/content/site";
import { cormorant, lora } from "./fonts";
import "./globals.css";

const title = `${site.fullName} · creative developer`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  // og:image and twitter:image come from app/opengraph-image.tsx.
  openGraph: { type: "website", url: "/", siteName: site.fullName, title, description: site.description, locale: "en" },
  twitter: { card: "summary_large_image", title, description: site.description },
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
