import { VineFrame } from "@/components/illustrations/backdrops";
import { StoryTimeline } from "@/components/motion/StoryTimeline";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { storyIntro } from "@/content/story";

/** Scroll timeline: sticky year column, vine spine, three chapters (docs/Motion.md). */
export function MyStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="relative isolate py-16 md:py-24">
      <VineFrame />
      <Container>
        <StoryTimeline
          intro={
            <>
              <p className="text-meta text-muted">{storyIntro.label}</p>
              <SectionHeading id="story-title" className="mt-2">
                {storyIntro.heading}
              </SectionHeading>
            </>
          }
        />
      </Container>
    </section>
  );
}
