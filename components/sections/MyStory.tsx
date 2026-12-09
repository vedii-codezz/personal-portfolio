import { StoryLotus } from "@/components/illustrations/StoryLotus";
import { ScrollVar } from "@/components/motion/ScrollVar";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Todo } from "@/components/ui/Todo";
import { isProd } from "@/components/ui/FieldText";
import { chapters } from "@/content/story";

// Slender stem with a gentle sway. Stretched to the list height; nearly vertical, so the stroke stays even.
const STEM = "M20 0C28 60 12 120 20 190S30 320 20 400S10 530 20 610S30 740 20 820S12 940 20 1000";

const CONFIRM = "from Vedii, confirm";

/** One long vine that draws as you scroll; each chapter's lotus opens as the chapter enters. */
export function MyStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="py-16 md:py-24">
      <Container>
        <SectionHeading id="story-title">My Story</SectionHeading>
        <ol className="relative mt-12 md:mt-16">
          <ScrollVar
            offset={["start 70%", "end 55%"]}
            className="pointer-events-none absolute inset-y-0 left-0 flex w-14 justify-center md:w-24"
          >
            <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className="h-full w-10">
              <path pathLength={1} d={STEM} fill="none" strokeWidth="1.25" strokeLinecap="round" className="draw-path stroke-petal-dust" />
            </svg>
          </ScrollVar>

          {chapters.map((c, i) => (
            <li key={c.slug} className="relative grid grid-cols-[3.5rem_1fr] gap-4 pb-14 last:pb-0 md:grid-cols-[6rem_1fr] md:gap-10 md:pb-20">
              <ScrollVar offset={["start 85%", "start 45%"]} className="-mt-2">
                <StoryLotus flip={i % 2 === 1} className="w-14 md:w-24" />
              </ScrollVar>
              <div className="max-w-[60ch] pt-2 md:pt-6">
                <h3 className="font-heading text-h3 font-semibold text-heading">{c.title}</h3>
                <p className="mt-1 text-meta text-cacao-bark">
                  <Todo label={CONFIRM}>{c.meta.join(" · ")}</Todo>
                </p>
                {c.body && (
                  <p className="mt-3">
                    <Todo label={CONFIRM}>{c.body}</Todo>
                  </p>
                )}
                {c.links.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-6">
                    {c.links.map((l) =>
                      l.href ? (
                        <li key={l.label}>
                          <Link href={l.href} className="inline-flex min-h-11 items-center">
                            {l.label}
                          </Link>
                        </li>
                      ) : isProd ? null : (
                        <li key={l.label} className="inline-flex min-h-11 items-center">
                          <Todo>{l.label}</Todo>
                        </li>
                      ),
                    )}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
