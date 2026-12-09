import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

// intro-* classes: revealed in sequence after the loading page (app/globals.css, "Intro").
// They stay visible under the overlay (LCP, SEO); without it they are plain, visible content.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[calc(100svh-3rem)] items-center py-20 md:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7">
          {/* tabIndex -1: the loading page moves focus here when it closes */}
          <h1 id="hero-title" tabIndex={-1} className="intro-name font-heading text-hero font-semibold text-heading outline-none">
            {site.fullName}
          </h1>
          <div className="intro-text mt-6 space-y-4">
            <p className="text-lead text-cacao-bark italic">{site.nameLine}</p>
            <p className="font-heading text-h3 font-semibold text-heading">{site.tagline}</p>
            <p className="max-w-[52ch]">{site.role}</p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="#work">View work</Button>
              <Button href="#contact" variant="secondary">
                Contact
              </Button>
            </div>
          </div>
        </div>
        <div className="intro-portrait md:col-span-5">
          {/* The file is uncropped 9:16; the 4:5 frame shows face and shoulders via object-position. */}
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md border border-chalk bg-honey-oatmilk md:max-w-none">
            <Image
              src="/images/profile.jpg"
              alt="Portrait of Bedantika Mondal"
              width={675}
              height={1200}
              sizes="(min-width: 768px) 430px, 384px"
              preload
              className="h-full w-full object-cover object-[50%_18%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
