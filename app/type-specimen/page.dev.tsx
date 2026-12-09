import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Source_Serif_4 } from "next/font/google";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

// Alternative body font, loaded only on this page for comparison with Lora.
const sourceSerif = Source_Serif_4({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Type specimen",
  robots: { index: false, follow: false },
};

// shortcut: sample name until the full name is confirmed (docs/Content.md, TODO: ask Vedii).
const NAME = "Vedii";

const sampleText =
  "Alpona is drawn by hand at the threshold, one unbroken line at a time. This paragraph shows how the body font reads at its real size on Ivory Bloom, with enough length to wrap across several lines.";

function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 text-meta italic ${dark ? "text-powder-rose" : "text-cacao-bark"}`}>
      {children}
    </p>
  );
}

function Headings({ dark = false }: { dark?: boolean }) {
  const text = dark ? "text-ivory-bloom" : "text-heading";
  return (
    <div className="space-y-10">
      <p className={`font-heading text-hero font-semibold ${text}`}>{NAME}</p>
      <div className="space-y-4">
        <p className={`font-heading text-h2 font-semibold ${text}`}>Selected Work</p>
        <p className={`font-heading text-h2 font-semibold ${text}`}>My Story</p>
      </div>
    </div>
  );
}

const bodyFonts = [
  { name: "Lora (chosen)", className: "font-body" },
  { name: "Source Serif 4 (alternative)", className: sourceSerif.className },
];

export default function TypeSpecimen() {
  return (
    <main className="py-16">
      <Container className="space-y-24">
        <header className="max-w-[65ch] space-y-4">
          <h1 className="font-heading text-h3 font-semibold text-heading">Type specimen</h1>
          <p>
            Unlinked and not indexed. Headings are Cormorant Garamond 600; body is Lora, compared
            here with Source Serif 4.
          </p>
        </header>

        <section aria-labelledby="headings" className="space-y-8">
          <h2 id="headings" className="font-heading text-h3 font-semibold text-heading">
            Headings: Cormorant Garamond 600
          </h2>
          <div>
            <Label>On Ivory Bloom</Label>
            <Headings />
          </div>
          <div className="rounded-md bg-wineblossom p-8 md:p-12">
            <Label dark>On Wineblossom</Label>
            <Headings dark />
          </div>
          <p className="max-w-[65ch] text-meta text-cacao-bark italic">
            Letter ornaments and the hero flourish are deferred until after launch. Their code and
            placement map are kept, unused, in <code>components/illustrations/ornaments.tsx</code>{" "}
            and <code>content/ornaments.ts</code>.
          </p>
        </section>

        <section aria-labelledby="body-font" className="space-y-8">
          <h2 id="body-font" className="font-heading text-h3 font-semibold text-heading">
            Body: Lora vs Source Serif 4
          </h2>
          <div className="grid gap-12 md:grid-cols-2">
            {bodyFonts.map((font) => (
              <div key={font.name} className={`${font.className} space-y-6`}>
                <h3 className="font-heading text-lead font-semibold text-heading">{font.name}</h3>
                {(["17px", "18px", "20px"] as const).map((size) => (
                  <div key={size}>
                    <Label>{size}, weight 400, line-height 1.7</Label>
                    <p className="max-w-[65ch] leading-[1.7]" style={{ fontSize: size }}>
                      {sampleText}
                    </p>
                  </div>
                ))}
                <div>
                  <Label>18px italic and 600</Label>
                  <p className="max-w-[65ch] italic">{sampleText}</p>
                  <p className="mt-4 max-w-[65ch] font-semibold">{sampleText}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ui" className="space-y-6">
          <h2 id="ui" className="font-heading text-h3 font-semibold text-heading">
            UI primitives
          </h2>
          <div>
            <Label>Caption (16px italic)</Label>
            <p className="text-meta text-cacao-bark italic">
              Figure 1. A caption sits under a screenshot.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="#ui">Primary button</Button>
            <Button variant="secondary">Secondary button</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-md bg-rose-ink p-8">
            <Button variant="onDark">Button on dark</Button>
          </div>
          <p>
            A <Link href="#ui">text link</Link> inside a sentence.
          </p>
          <div className="flex flex-wrap gap-2">
            <Tag>Next.js</Tag>
            <Tag>Accessibility</Tag>
          </div>
          <SectionHeading>Plain section heading</SectionHeading>
        </section>
      </Container>
    </main>
  );
}
