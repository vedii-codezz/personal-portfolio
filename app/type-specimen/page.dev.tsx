import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Bindu, Bloom, Bud, Flourish, Tendril } from "@/components/illustrations/ornaments";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { samarkan } from "../fonts";

// Dev-only route (`page.dev.tsx`, see next.config.ts): it is not built by `next build`,
// so the personal-use-only Burgundia font below never ships.
const burgundia = localFont({
  src: "../../public/fonts/burgundia/Burgundia_PERSONAL_USE_ONLY.otf",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Type specimen",
  robots: { index: false, follow: false },
};

// shortcut: sample name until the full name is confirmed (docs/Content.md, TODO: ask Vedii).
const NAME = "Vedii";
const CHARSET = [
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "abcdefghijklmnopqrstuvwxyz",
  "0123456789",
  ".,;:!?'\"&()-–—/@#%*",
];

const displayFonts = [
  { name: "Samarkan", className: samarkan.className },
  { name: "Burgundia (personal use only: dev preview)", className: burgundia.className },
];

const sampleText =
  "Alpona is drawn by hand at the threshold, one unbroken line at a time. This paragraph shows how Cormorant Garamond reads at body size on Ivory Bloom.";

/** Rough ornament placement for judging fit only. Per-font tuning happens in Phase 3. */
function OrnamentedName({ fontClass }: { fontClass: string }) {
  return (
    <div className={`${fontClass} flex flex-col items-center text-hero text-heading`}>
      <div className="mb-[0.15em] w-[min(320px,40%)] text-petal-dust">
        <Flourish />
      </div>
      <p>
        <span className="relative inline-block">
          V
          <Tendril className="absolute top-[12%] left-[8%] text-powder-rose" />
        </span>
        <span className="relative inline-block">
          e
          <Bloom filled className="absolute top-[52%] left-1/2 -translate-1/2 text-petal-dust" />
        </span>
        <span className="relative inline-block">
          d
          <Bud className="absolute top-[62%] left-[38%] -translate-1/2 text-petal-dust" />
        </span>
        ii
      </p>
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-meta text-cacao-bark italic">{children}</p>;
}

export default function TypeSpecimen() {
  return (
    <main className="py-16">
      <Container className="space-y-24">
        <header className="max-w-[65ch] space-y-4">
          <h1 className="text-h3 font-semibold text-heading">Type specimen</h1>
          <p>
            Unlinked and not indexed. This page only exists in <code>npm run dev</code>. Compare
            Samarkan and Burgundia and choose the main display font. Burgundia is personal use
            only, so it needs a licence before it can go on the public site.
          </p>
        </header>

        <section aria-labelledby="display-fonts" className="space-y-8">
          <h2 id="display-fonts" className="text-h3 font-semibold text-heading">
            Display fonts
          </h2>
          <div className="grid gap-12 md:grid-cols-2">
            {displayFonts.map((font) => (
              <div key={font.name} className="min-w-0 space-y-10">
                <h3 className="text-lead font-semibold">{font.name}</h3>

                <div>
                  <Label>Name, hero size, on Ivory Bloom</Label>
                  <p className={`${font.className} text-hero text-heading`}>{NAME}</p>
                </div>

                <div className="rounded-md bg-wineblossom p-8">
                  <p className="mb-4 text-meta text-powder-rose italic">On Wineblossom</p>
                  <p className={`${font.className} text-hero text-ivory-bloom`}>{NAME}</p>
                </div>

                <div>
                  <Label>Section titles</Label>
                  <p className={`${font.className} text-h2 text-heading`}>Selected Work</p>
                  <p className={`${font.className} text-h2 text-heading`}>My Story</p>
                </div>

                <div>
                  <Label>Name with letter ornaments (rough placement)</Label>
                  <OrnamentedName fontClass={font.className} />
                </div>

                <div>
                  <Label>Character set</Label>
                  <div className={`${font.className} text-lead break-all text-espresso`}>
                    {CHARSET.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ornaments" className="space-y-8">
          <h2 id="ornaments" className="text-h3 font-semibold text-heading">
            Ornaments
          </h2>
          <ul className="flex flex-wrap items-end gap-12">
            {[
              { name: "bud", el: <Bud className="size-24 text-petal-dust" /> },
              { name: "bloom", el: <Bloom className="size-24 text-petal-dust" /> },
              { name: "bloom (filled)", el: <Bloom filled className="size-24 text-petal-dust" /> },
              { name: "tendril", el: <Tendril className="size-24 text-powder-rose" /> },
              { name: "bindu", el: <Bindu className="size-24 text-petal-dust" /> },
            ].map(({ name, el }) => (
              <li key={name} className="flex flex-col items-center gap-2">
                {el}
                <span className="text-meta">{name}</span>
              </li>
            ))}
            <li className="flex w-80 flex-col items-center gap-2">
              <Flourish className="text-petal-dust" />
              <span className="text-meta">flourish</span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="body-font" className="space-y-8">
          <h2 id="body-font" className="text-h3 font-semibold text-heading">
            Body font: Cormorant Garamond
          </h2>
          <div className="grid gap-10 md:grid-cols-2">
            {(["18px", "20px"] as const).map((size) => (
              <div key={size} className="space-y-6">
                {(
                  [
                    ["500", "font-medium"],
                    ["600", "font-semibold"],
                    ["700", "font-bold"],
                    ["500 italic", "font-medium italic"],
                  ] as const
                ).map(([label, cls]) => (
                  <div key={label}>
                    <Label>
                      {size}, weight {label}
                    </Label>
                    <p
                      className={`max-w-[65ch] ${cls} ${size === "18px" ? "text-meta leading-[1.6]" : "text-[1.25rem] leading-[1.6]"}`}
                    >
                      {sampleText}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <Label>Caption</Label>
              <p className="text-meta text-cacao-bark italic">
                Figure 1. A caption sits under a screenshot in italic Cormorant.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="#body-font">Primary button</Button>
              <Button variant="secondary">Secondary button</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4 rounded-md bg-rose-ink p-8">
              <Button variant="onDark">Button on dark</Button>
            </div>
            <p>
              A <Link href="#body-font">text link</Link> inside a sentence.
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag>Next.js</Tag>
              <Tag>Accessibility</Tag>
            </div>
            <SectionHeading>Section heading</SectionHeading>
          </div>
        </section>
      </Container>
    </main>
  );
}
