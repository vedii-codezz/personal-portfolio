"use client";

import { useEffect } from "react";

/**
 * Header state (docs/Design.md, "Navigation"): data-scrolled on the header after 8px of scroll (solid backdrop),
 * and aria-current on the link of the section crossing the reading line (45% of the viewport).
 */
export function HeaderState() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"]')];
    const onScroll = () => header?.toggleAttribute("data-scrolled", scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        links.forEach((a) => {
          const section = document.getElementById(a.hash.slice(1));
          if (section && visible.has(section)) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-45% 0px -54% 0px" }, // a thin band: one section at a time
    );
    links.forEach((a) => {
      const section = document.getElementById(a.hash.slice(1));
      if (section) io.observe(section);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return null;
}
