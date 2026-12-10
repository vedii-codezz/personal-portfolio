import type { CSSProperties } from "react";
import Image from "next/image";
import { CornerLotus } from "@/components/illustrations/backdrops";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import photoDark from "@/public/images/landscape-dark.webp";
import photoLight from "@/public/images/landscape-light.webp";

// The two duotones of Vedii's landscape photo fill the name (docs/Design.md, "Hero name"); the blur placeholder
// sits under each until it loads, and solid fg under both.
const photo = (img: typeof photoDark) => `url(${img.src}), url(${img.blurDataURL})`;
const nameStyle = { "--photo-dark": photo(photoDark), "--photo-light": photo(photoLight) } as CSSProperties;
const [firstName, ...rest] = site.fullName.split(" ");

// The loading page reveals this by scroll: .intro-wrap adds 150svh of scroll while .intro-stage is pinned,
// and the intro-* parts fade in from --reveal (app/globals.css, "Loading page"). They stay at opacity 1
// under the overlay until then (LCP, SEO). Without JS: a plain, visible hero.
export function Hero() {
  return (
    <div className="intro-wrap">
      <section aria-labelledby="hero-title" className="intro-stage relative isolate flex min-h-[calc(100svh-3rem)] items-center py-20 md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 -z-10 w-[min(40vw,15rem)]">
          <div className="bd-drift">
            <CornerLotus className="w-full" />
          </div>
        </div>
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="@container lg:col-span-7">
            {/* tabIndex -1: the loading page moves focus here when it closes */}
            <h1 id="hero-title" tabIndex={-1} style={nameStyle} className="hero-name intro-name font-heading font-bold uppercase outline-none">
              <span className="hero-line">
                <span>{firstName}</span>
              </span>{" "}
              <span className="hero-line">
                <span>{rest.join(" ")}</span>
              </span>
            </h1>
            <div className="intro-text mt-6 space-y-4">
              <p className="text-lead text-muted italic">{site.nameLine}</p>
              <p className="font-heading text-h3 font-semibold text-fg">{site.tagline}</p>
              <p className="max-w-[52ch]">{site.role}</p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button href="#work">View work</Button>
                <Button href="#contact" variant="secondary">
                  Contact
                </Button>
              </div>
            </div>
          </div>
          <div className="intro-portrait lg:col-span-5">
            {/* The file is uncropped 9:16; the 4:5 frame shows face and shoulders via object-position. */}
            <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md border border-line bg-surface lg:max-w-none">
              <Image
                src="/images/profile.jpg"
                alt="Portrait of Bedantika Mondal"
                width={675}
                height={1200}
                sizes="(min-width: 1024px) 430px, 384px"
                preload
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
