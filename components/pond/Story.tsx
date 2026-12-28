import Image from "next/image";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Todo } from "@/components/ui/Todo";
import { chapters, storyIntro } from "@/content/story";
import { Stop } from "./Stop";

const CONFIRM = "from Vedii, confirm";

/** My Story: the grains write each chapter's date above its text, beside a lotus that is further open each time. */
export function Story() {
  return (
    <section id="story" aria-labelledby="story-title">
      {chapters.map((c, i) => (
        <Stop key={c.slug} at={2 + i} className="pond-chapter">
          {i === 0 && (
            <div>
              <p className="text-meta text-muted">{storyIntro.label}</p>
              <SectionHeading id="story-title">{storyIntro.heading}</SectionHeading>
            </div>
          )}
          <div className="pond-text">
            {i === 0 && (
              // The file is uncropped 9:16; the 4:5 frame shows face and shoulders via object-position.
              <Image src="/images/profile.jpg" alt="Portrait of Bedantika Mondal" width={675} height={1200} sizes="132px" className="pond-portrait rounded-md object-cover object-[50%_18%]" />
            )}
            <div className="pond-chapter-title">
              <h3 className="font-heading text-fg">{c.title}</h3>
              <p>
                <Todo label={CONFIRM}>{c.subtitle}</Todo>
              </p>
              <p className="font-semibold">
                <Todo label={CONFIRM}>{c.dateRange}</Todo>
              </p>
            </div>
            <div className="pond-chapter-facts">
              <ul>
                {c.bullets.map((b) => (
                  <li key={b}>
                    <Todo label={CONFIRM}>{b}</Todo>
                  </li>
                ))}
              </ul>
              {c.links.length > 0 && (
                <ul className="flex flex-wrap gap-x-6">
                  {c.links.map(
                    (l) =>
                      l.href && (
                        <li key={l.label}>
                          <Link href={l.href} className="inline-flex min-h-11 items-center" {...(l.newTab && { target: "_blank", rel: "noopener" })}>
                            {l.label}
                            {/* two chapters say "View certificate": name the chapter for screen readers */}
                            {l.newTab && <span className="sr-only">: {c.title} (opens in a new tab)</span>}
                          </Link>
                        </li>
                      ),
                  )}
                </ul>
              )}
            </div>
          </div>
        </Stop>
      ))}
    </section>
  );
}
