import { hours, specialHours, formatHour, type SpecialDay } from "@/data/site";

/**
 * Whether Cascarelli's is open, on any date, with the holiday and special
 * days in site.ts taken into account. Everything is worked out on the clock
 * in Homer (America/Detroit), so a visitor in another time zone sees the
 * same answer as someone on Main Street.
 *
 * Pure functions over a Date, so the open-now line (a client component, on
 * the visitor's clock) and the build (structured data) read the same rules,
 * and a test can pin the clock to any day.
 */

const TZ = "America/Detroit";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/* A typo here would put a wrong "Open now" on every page, so it stops the
   build instead. */
for (const s of specialHours) {
  const bad =
    !DATE_RE.test(s.date) ||
    Number.isNaN(Date.parse(`${s.date}T12:00:00Z`)) ||
    !s.label.trim() ||
    (!s.closed &&
      (typeof s.open !== "number" || typeof s.close !== "number" || s.open < 0 || s.close > 24 || s.open >= s.close));
  if (bad) throw new Error(`specialHours in src/data/site.ts: check the line for ${JSON.stringify(s)}`);
}
if (new Set(specialHours.map((s) => s.date)).size !== specialHours.length) {
  throw new Error("specialHours in src/data/site.ts: the same date is listed twice");
}

/** Today's date in Homer as YYYY-MM-DD, and the hour as a decimal (14.5 is 2:30pm). */
export function homerNow(now: Date = new Date()): { date: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "numeric",
    minute: "numeric",
    // h23, not hour12:false: the latter can render midnight as "24".
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")) + Number(get("minute")) / 60,
  };
}

/** A YYYY-MM-DD date moved by whole days, calendar arithmetic only. */
export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function weekday(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

export function specialOn(date: string): SpecialDay | undefined {
  return specialHours.find((s) => s.date === date);
}

/** The hours on one date: null when closed all day. */
export function hoursOn(date: string): { open: number; close: number } | null {
  const special = specialOn(date);
  if (special) return special.closed ? null : { open: special.open!, close: special.close! };
  const week = hours.find((h) => h.day === weekday(date));
  return week ? { open: week.open, close: week.close } : null;
}

const WEEKDAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "Open now until 9pm", "Closed today for Christmas Day. Opens Friday at 11am", and so on. */
export function openStatus(now: Date = new Date()): { open: boolean; text: string } {
  const { date, hour } = homerNow(now);
  const today = hoursOn(date);
  const special = specialOn(date);

  if (today && hour >= today.open && hour < today.close) {
    return {
      open: true,
      text: special
        ? `Open until ${formatHour(today.close)} today for ${special.label}`
        : `Open now until ${formatHour(today.close)}`,
    };
  }

  let next = "";
  for (let i = 0; i < 15 && !next; i++) {
    const d = addDays(date, i);
    const h = hoursOn(d);
    if (!h || (i === 0 && hour >= h.open)) continue;
    next =
      i === 0
        ? `today at ${formatHour(h.open)}`
        : i === 1
          ? `tomorrow at ${formatHour(h.open)}`
          : i < 7
            ? `${WEEKDAY[weekday(d)]} at ${formatHour(h.open)}`
            : `${formatDay(d)} at ${formatHour(h.open)}`;
  }

  const lead = special?.closed ? `Closed today for ${special.label}` : "Closed";
  return { open: false, text: next ? `${lead}. Opens ${next}` : lead };
}

/** "Wed, Dec 24" for a YYYY-MM-DD date. */
export function formatDay(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** "Closed" or "11am to 3pm". */
export function describeSpecial(s: SpecialDay): string {
  return s.closed ? "Closed" : `${formatHour(s.open!)} to ${formatHour(s.close!)}`;
}

/** The special days from today through `days` ahead, soonest first. */
export function upcomingSpecials(now: Date = new Date(), days = 14): SpecialDay[] {
  const { date } = homerNow(now);
  const last = addDays(date, days);
  return specialHours
    .filter((s) => s.date >= date && s.date <= last)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** schema.org specialOpeningHoursSpecification, for every listed day. */
export function specialHoursSchema() {
  const time = (h: number) =>
    `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
  return specialHours.map((s) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: s.date,
    validThrough: s.date,
    // schema.org's way to say closed all day: opens and closes at midnight.
    opens: s.closed ? "00:00" : time(s.open!),
    closes: s.closed ? "00:00" : time(s.close!),
  }));
}
