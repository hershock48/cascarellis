"use client";

import { useSyncExternalStore } from "react";
import type { SpecialDay } from "@/data/site";
import { describeSpecial, formatDay, homerNow, upcomingSpecials } from "@/lib/hours";

/* useSyncExternalStore wants the same array back until the answer changes,
   and the answer only changes when the date in Homer does. The server has no
   visitor clock, so it renders nothing and the browser fills it in. */
const NONE: SpecialDay[] = [];
let cache: { date: string; days: SpecialDay[] } | null = null;
function upcoming(): SpecialDay[] {
  const { date } = homerNow();
  if (!cache || cache.date !== date) {
    const days = upcomingSpecials();
    cache = { date, days: days.length ? days : NONE };
  }
  return cache.days;
}
const noSubscription = () => () => {};

/**
 * The holiday and special days coming up in the next two weeks, under the
 * weekly hours wherever those are shown. Worked out on the visitor's clock
 * in the browser, because the pages are built ahead of time and a list
 * baked in at build would still be showing Christmas in February. With no
 * special day coming up it draws nothing at all.
 */
export default function HolidayHours({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const days = useSyncExternalStore(noSubscription, upcoming, () => NONE);

  if (days.length === 0) return null;

  const dark = tone === "dark";
  return (
    <div className={className}>
      <p className={`eyebrow ${dark ? "text-gold" : "text-red"}`}>Holiday hours</p>
      <ul className={`mt-2 divide-y ${dark ? "divide-cream/10" : "divide-ink/10"}`}>
        {days.map((d) => (
          <li key={d.date} className="flex items-baseline justify-between gap-4 py-2">
            <span className={dark ? "text-cream/70" : "text-ink/65"}>
              {d.label}, <span className="whitespace-nowrap">{formatDay(d.date)}</span>
            </span>
            <span className={`shrink-0 font-semibold ${dark ? "text-cream" : "text-ink"}`}>
              {describeSpecial(d)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
