import { SectionHeading } from "@/components/ui/SectionHeading";
import { stackGroups, stackIntro, usedIn } from "@/content/stack";
import { Stop } from "./Stop";

/** Tech Stack: the 19 tools hang from garlands in the 3D; the same list is on the page (.pond-word hides it while they do). */
export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title">
      <Stop at={5} className="pond-stack">
        <div>
          <p className="text-meta text-muted">{stackIntro.label}</p>
          <SectionHeading id="stack-title">{stackIntro.heading}</SectionHeading>
        </div>
        <div className="pond-word pond-groups">
          {stackGroups.map((g) => (
            <div key={g.label}>
              <h3 className="font-heading text-fg">{g.label}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="pond-used text-meta text-muted">
          {stackGroups.map((g) => {
            const used = usedIn(g.items);
            return (
              <li key={g.label}>
                {used.length > 0 && (
                  <>
                    <strong className="font-semibold text-fg">{g.label}</strong>, used in: {used.join(", ")}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </Stop>
    </section>
  );
}
