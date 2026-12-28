import { CopyEmail } from "@/components/sections/CopyEmail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { Stop } from "./Stop";

const [user, domain] = site.email.split("@");
const linkClass = "font-heading text-action decoration-accent decoration-1 underline-offset-8 hover:underline focus-visible:underline";

/** Contact: back at the surface, over the finished alpona. No form. */
export function Reach() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Stop at={6} className="pond-reach">
        <div>
          <SectionHeading id="contact-title">Have something in mind? Let’s make it real.</SectionHeading>
          <p className="mt-6">
            {/* break before "@" on narrow screens instead of mid-word */}
            <a href={`mailto:${site.email}`} className={`${linkClass} pond-mail`}>
              {user}
              <wbr />@{domain}
            </a>
          </p>
          <p className="mt-2">
            <CopyEmail email={site.email} />
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-8">
            <li>
              <a href={site.github} className={`${linkClass} inline-flex min-h-11 items-center text-h3`}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={`${linkClass} inline-flex min-h-11 items-center text-h3`}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </Stop>
    </section>
  );
}
