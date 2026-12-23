"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Search the menu as you type. The menu is 24 screens on a phone, and the
 * section bar only helps someone who already knows which section "chicken"
 * or "gluten free" lives in.
 *
 * It filters the page the server already rendered rather than holding a
 * second copy of the menu: every dish and every build-your-own option is
 * marked data-dish, every section data-menu-section (with its title in
 * data-title, so "pizza" finds every pie), and anything that is only
 * decoration while searching (the section photographs) data-menu-photo.
 * A dish matches when every word typed is in its name, description, price
 * line or section title; "nuts" also matches the dishes with the nut mark.
 * A trailing s is forgiven, so "burgers" finds "burger".
 *
 * Without JavaScript the box is inert and the whole menu shows, which is the
 * page it filters anyway.
 */

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9$.]+/g, " ")
    .trim();

function matches(text: string, terms: string[]) {
  return terms.every(
    (t) => text.includes(t) || (t.length > 3 && t.endsWith("s") && text.includes(t.slice(0, -1))),
  );
}

export default function MenuSearch() {
  const [query, setQuery] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const terms = normalize(query).split(" ").filter(Boolean);
    const searching = terms.length > 0;
    let total = 0;
    document.querySelectorAll<HTMLElement>("[data-menu-section]").forEach((section) => {
      const title = section.dataset.title ?? "";
      let shown = 0;
      section.querySelectorAll<HTMLElement>("[data-dish]").forEach((dish) => {
        const text = normalize(`${title} ${dish.textContent ?? ""} ${dish.dataset.nuts ? "nuts nut" : ""}`);
        const ok = !searching || matches(text, terms);
        dish.hidden = !ok;
        if (ok) shown += 1;
      });
      section.querySelectorAll<HTMLElement>("[data-group]").forEach((group) => {
        group.hidden = searching && !group.querySelector("[data-dish]:not([hidden])");
      });
      section.querySelectorAll<HTMLElement>("[data-menu-photo]").forEach((photo) => {
        photo.hidden = searching;
      });
      section.hidden = searching && shown === 0;
      total += shown;
    });
    // Effects may set state from what they just did to the page; the count
    // is the result of the DOM walk above, not a value React could derive.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(searching ? total : null);
  }, [query]);

  return (
    <section aria-label="Search the menu" className="border-b border-ink/10">
      <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
        <label htmlFor="menu-search" className="sr-only">
          Search the menu
        </label>
        <div className="relative max-w-xl">
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="m13 13 4 4" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            id="menu-search"
            type="search"
            inputMode="search"
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
            placeholder="Search the menu: chicken, gluten free, wings…"
            className="h-12 w-full rounded-sm border border-ink/20 bg-cream pl-12 pr-20 text-[1rem] text-ink placeholder:text-ink/45 focus:border-red focus:outline-none focus:ring-2 focus:ring-red/25 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 min-h-10 -translate-y-1/2 rounded-sm px-3 text-sm font-semibold text-red hover:bg-red/5"
            >
              Clear
            </button>
          )}
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-sm text-ink/65">
          {count === null
            ? ""
            : count === 0
              ? "Nothing on the menu matches that. Call us and ask, we may be able to make it."
              : `${count} ${count === 1 ? "match" : "matches"}`}
        </p>
      </div>
    </section>
  );
}
