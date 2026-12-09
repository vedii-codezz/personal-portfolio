import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Todo } from "@/components/ui/Todo";

/** Anchor target for a section that Phase 5 builds, so header links already land somewhere. */
export function SectionStub({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="min-h-svh border-t border-chalk py-24 md:py-32">
      <Container>
        <SectionHeading id={`${id}-title`}>
          <Todo label="built in Phase 5">{title}</Todo>
        </SectionHeading>
      </Container>
    </section>
  );
}
