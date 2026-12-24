"use client";

import { useEffect, useRef, useState } from "react";
import { realignHash } from "@/lib/realignHash";

/**
 * Section jump links: the menu's fourteen sections, and the bar's four.
 *
 * Publishes its own height as --subnav-h so anchor targets can offset by the
 * full sticky stack, and highlights whichever section you are currently
 * looking at so the bar tells you where you are instead of just where you
 * could go.
 */
export default function MenuSubnav({
  sections,
  label = "Menu sections",
}: {
  /** Anything with an id on the page and a name for the chip. `plain` is
      the everyday word for a house name ("Family Tree" is pasta). */
  sections: { id: string; title: string; plain?: string }[];
  label?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [active, setActive] = useState(sections[0]?.id ?? "");
  /* Whether there are chips past either edge. With a mouse the strip has no
     scrollbar and nothing to drag, so five of the menu's fourteen sections
     sat past the right edge with only a fade to hint at them. */
  const [more, setMore] = useState({ left: false, right: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const left = list.scrollLeft > 4;
      const right = list.scrollLeft + list.clientWidth < list.scrollWidth - 4;
      setMore((m) => (m.left === left && m.right === right ? m : { left, right }));
    };
    list.addEventListener("scroll", update, { passive: true });
    // Fires once on observe, which is the first measurement.
    const ro = new ResizeObserver(update);
    ro.observe(list);
    return () => {
      list.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const list = listRef.current;
    if (list) list.scrollBy({ left: dir * list.clientWidth * 0.7, behavior: "smooth" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () =>
      document.documentElement.style.setProperty(
        "--subnav-h",
        `${Math.round(el.getBoundingClientRect().height)}px`,
      );
    apply();
    // A direct load of /menu#burgers jumped before this height was known.
    realignHash();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      // Only count a section as current once it is under the sticky stack.
      { rootMargin: "-190px 0px -60% 0px", threshold: 0 },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [sections]);

  /* Keep the active chip in view as you scroll a long menu on a phone.

     This scrolls the STRIP, sideways, and nothing else. It used to call
     scrollIntoView on the chip, which also scrolls the page whenever the
     strip itself is off screen. On a short phone the strip starts below
     the fold, so the menu page slid down by itself on load, and because a
     new scroll cancels the one in flight, a deep link to a section far
     down the page (#nuts, #greens) was cut off at the top. */
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!list || !chip) return;
    const listBox = list.getBoundingClientRect();
    const chipBox = chip.getBoundingClientRect();
    const left = list.scrollLeft + chipBox.left - listBox.left - (listBox.width - chipBox.width) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      ref={ref}
      aria-label={label}
      className="sticky-subnav sticky z-30 border-b border-ink/10 bg-cream/92 backdrop-blur-md"
    >
      <div className="relative mx-auto max-w-6xl">
        <ul
          ref={listRef}
          /* The strip scrolls sideways and has no scrollbar, so the edges
             fade: a chip dissolving at the right is the cue that there are
             more. The extra right padding lets the last chip clear the fade
             once you reach the end. */
          className="flex gap-2 overflow-x-auto py-2.5 pl-5 pr-12 sm:pl-8 [mask-image:linear-gradient(to_right,transparent,#000_1.25rem,#000_calc(100%-3rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section) => {
            const current = active === section.id;
            return (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  data-chip={section.id}
                  aria-current={current ? "true" : undefined}
                  className={`tap rounded-sm px-4 text-sm font-semibold transition-colors ${
                    current
                      ? "bg-red text-cream"
                      : "text-ink/70 hover:bg-ink/5 hover:text-red"
                  }`}
                >
                  {section.title}
                  {/* The chip is a flex row, which drops a bare space from the
                      layout, so the gap is a margin; the space stays in the
                      text for a screen reader. */}
                  {section.plain && " "}
                  {section.plain && (
                    <span className="ml-1.5 font-normal">&middot; {section.plain}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
        {/* Arrows from md up, only on the side that has more. A phone swipes
            the strip, and the fade is cue enough there. */}
        {(["left", "right"] as const).map((side) =>
          more[side] ? (
            <button
              key={side}
              type="button"
              onClick={() => nudge(side === "left" ? -1 : 1)}
              aria-label={side === "left" ? "Earlier sections" : "More sections"}
              className={`absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-cream text-ink shadow-sm transition-colors hover:border-red hover:text-red md:grid ${
                side === "left" ? "left-1 sm:left-2" : "right-1 sm:right-2"
              }`}
            >
              <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d={side === "left" ? "m12 5-5 5 5 5" : "m8 5 5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : null,
        )}
      </div>
    </nav>
  );
}
