import type { Metadata, Viewport } from "next";
import { BackdropDefs } from "@/components/illustrations/backdrops";
import { THEME_SCRIPT } from "@/components/theme/theme-script";
import { PALETTE } from "@/lib/palette";
import { site } from "@/content/site";
import { bodoni, cormorant, lora } from "./fonts";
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

// theme-color per system theme; the theme script and toggle keep it in step with a stored choice
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: PALETTE.rose },
    { media: "(prefers-color-scheme: dark)", color: PALETTE.maroon },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme and intro scripts set data-theme and data-intro on <html> before React hydrates.
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${lora.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <BackdropDefs />
        {children}
      </body>
    </html>
  );
}
