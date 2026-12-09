import type { Metadata } from "next";
import Link from "next/link";
import MenuSubnav from "@/components/MenuSubnav";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { drinks } from "@/data/menu";
import {
  tapNotes,
  cocktailNotes,
  holidayPhoto,
  type DrinkSection,
  type HolidayDrink,
} from "@/data/bar";
import { barData } from "@/data/liveBar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Drinks",
  description:
    "Twenty taps at Cascarelli's in Homer, Michigan: Michigan beer on every handle but the PBR, plus a craft soda and a cider. Full wine list, Moscow mules, martinis, mocktails, and draft beer and wine to go.",
  alternates: { canonical: "/drinks" },
};

const barSections = [
  { id: "holiday", title: "Holiday" },
  { id: "taps", title: "On Tap" },
  { id: "cocktails", title: "Cocktails" },
  { id: "wine", title: "Wine" },
  { id: "zero-proof", title: "Zero Proof" },
];

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-baseline gap-5">
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      <span
        aria-hidden
        className="h-px flex-1 bg-gradient-to-r from-ink/20 to-transparent"
      />
    </div>
  );
}

/* One treatment for every DrinkSection on the page, and it is the wine
   list's: a red group heading, then rows under hairlines with a dotted
   leader to the price. No panels; the third pass took the boxes out. The
   right-hand column arrives 150ms after the left, but only at md+ where two
   columns exist: on a phone the grid stacks, and a delay keyed to column
   position made lower groups pop in before upper ones. */
function DrinkLists({ sections }: { sections: DrinkSection[] }) {
  return (
    <div className="mt-10 grid gap-x-14 gap-y-12 md:grid-cols-2">
      {sections.map((section, i) => (
        <Reveal key={section.id} className={i % 2 === 1 ? "md:[transition-delay:150ms]" : ""}>
          <h3 className="font-display text-2xl font-semibold text-red">{section.title}</h3>
          {section.blurb && (
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/65">{section.blurb}</p>
          )}
          <ul className="mt-5">
            {section.items.map((item) => (
              <li key={item.name} className="border-b border-ink/10 py-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-bold">{item.name}</span>
                  <span
                    aria-hidden
                    className="min-w-6 flex-1 translate-y-[-0.2rem] border-b border-dotted border-ink/25"
                  />
                  <span className="shrink-0 text-sm font-semibold text-ink/70">{item.price}</span>
                </div>
                {item.note && <p className="mt-0.5 text-sm text-ink/65">{item.note}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

/* The holiday cocktails, as the owners launched them: a photograph each,
   two across on a phone and three from md up. A drink without a matching
   photograph still gets its card, name first, so one added in Scooplist
   mid-season is never left off. No price line until the owners set one. */
function HolidayCards({ drinks: list }: { drinks: HolidayDrink[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3">
      {list.map((drink, i) => {
        const photo = holidayPhoto(drink.name);
        return (
          <Reveal as="li" key={drink.name} delay={(i % 3) * 80}>
            {photo ? (
              <Photo
                name={photo}
                ratio="tall"
                sizes="(min-width: 1152px) 22rem, (min-width: 768px) 30vw, 46vw"
              />
            ) : (
              <div aria-hidden className="aspect-[4/5] rounded-panel bg-red/8" />
            )}
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
                {drink.name}
              </h3>
              {drink.price && (
                <span className="shrink-0 text-sm font-semibold text-ink/70">{drink.price}</span>
              )}
            </div>
            {drink.note && <p className="mt-1 text-sm leading-relaxed text-ink/65">{drink.note}</p>}
          </Reveal>
        );
      })}
    </ul>
  );
}

function WineBadges({ organic, vegan }: { organic?: boolean; vegan?: boolean }) {
  if (!organic && !vegan) return null;
  return (
    <span className="flex shrink-0 gap-1.5">
      {organic && (
        <span className="rounded-sm border border-ink/15 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wider text-ink/65">
          Organic
        </span>
      )}
      {vegan && (
        <span className="rounded-sm border border-ink/15 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wider text-ink/65">
          Vegan
        </span>
      )}
    </span>
  );
}

export default async function DrinksPage() {
  /* Live from Scooplist when the feed answers, the bar.ts snapshot on any
     failure — per section, and the page renders either way (liveBar.ts
     owns the fallback). */
  const { taps, onDeck, holiday, wineList, cocktails, zeroProof, live, updatedAt } =
    await barData();
  // Out of season the holiday board is empty: no section, no jump link.
  const sections = holiday.length > 0 ? barSections : barSections.filter((s) => s.id !== "holiday");

  return (
    <>
      <PageHero
        kicker="At the bar"
        title={drinks.drafts.heading}
        intro={drinks.drafts.blurb}
        cta={false}
      />

      {/* The to-go line, worth repeating everywhere, then the same sticky
          section bar the menu has: this page is four long lists, and the
          jump links used to scroll away with the first one. */}
      <section className="border-b border-ink/10 bg-cream-dim">
        <p className="mx-auto max-w-6xl px-5 py-4 text-[0.95rem] font-semibold text-red sm:px-8">
          {drinks.toGo}
        </p>
      </section>

      <MenuSubnav sections={sections} label="Drinks sections" />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {/* The holiday cocktails, first while they are on: the one part of
            the bar that is new this month. */}
        {holiday.length > 0 && (
          <section id="holiday" className="anchor-offset mb-16">
            <SectionHeading title="Holiday cocktails" />
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink/65">
              On the bar for the holiday season. Ask your server what goes
              into each one.
            </p>
            <HolidayCards drinks={holiday} />
          </section>
        )}

        {/* Tap list */}
        <section id="taps" className="anchor-offset">
          <SectionHeading title="On tap right now" />
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink/65">
            {tapNotes.rotation} Recent pours are logged on{" "}
            <a
              href={site.social.untappd}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-red underline"
            >
              Untappd
            </a>
            .
          </p>

          <Reveal>
            <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {/* Keyed on name+brewery: the list rotates and two breweries can
                pour identically named seasonals. */}
            {taps.map((tap) => (
              <li
                key={`${tap.name}-${tap.brewery}`}
                className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3.5"
              >
                <div>
                  <span className="font-display text-lg font-bold tracking-tight">
                    {tap.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink/65">
                    {tap.brewery}
                    {tap.local && (
                      <span className="ml-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-red">
                        Made in Homer
                      </span>
                    )}
                    {tap.low && (
                      <span className="ml-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-red">
                        Last call
                      </span>
                    )}
                  </span>
                  {tap.note && (
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink/60">{tap.note}</p>
                  )}
                </div>
                {tap.abv && (
                  <span className="shrink-0 text-sm font-semibold text-ink/65">{tap.abv}</span>
                )}
              </li>
            ))}
          </ul>
          </Reveal>

          {onDeck.length > 0 && (
            <p className="mt-6 text-[0.95rem] text-ink/65">
              <span className="font-semibold text-ink">On deck:</span>{" "}
              {onDeck.map((t) => t.name).join(", ")}
            </p>
          )}

          {live.taps && updatedAt && (
            <p className="mt-3 text-sm text-ink/65">
              Live from behind the bar &middot; updated{" "}
              {new Date(updatedAt).toLocaleDateString("en-US", {
                timeZone: "America/Detroit",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}

          <Reveal delay={150}>
            <p className="mt-8 rounded-panel border border-red/20 bg-red/5 px-6 py-4 text-center font-display text-lg font-bold tracking-tight text-red">
              {tapNotes.flights}
            </p>
          </Reveal>
        </section>

        {/* Cocktails */}
        <section id="cocktails" className="anchor-offset mt-16">
          <SectionHeading title="Cocktails" />
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink/65">
            {cocktailNotes}
          </p>
          <DrinkLists sections={cocktails} />
        </section>

        {/* Wine */}
        <section id="wine" className="anchor-offset mt-16">
          <SectionHeading title="Wine list" />
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink/65">
            Priced by the glass and the bottle. Bottles travel, so take one home
            on your way out.
          </p>

          {wineList.map((section) => (
            <Reveal key={section.id} className="mt-10">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-red">
                {section.title}
              </h3>
              <ul className="mt-5 grid gap-x-14 gap-y-6 md:grid-cols-2">
                {section.wines.map((wine) => (
                  <li
                    key={`${wine.name}-${wine.producer}`}
                    className="grid content-start gap-1 border-b border-ink/10 pb-5"
                  >
                    <div className="flex items-baseline gap-3">
                      <h4 className="font-display text-lg font-bold tracking-tight">
                        {wine.name}
                      </h4>
                      <span
                        aria-hidden
                        className="min-w-6 flex-1 translate-y-[-0.2rem] border-b border-dotted border-ink/25"
                      />
                      <span className="shrink-0 text-sm font-semibold text-ink/70">
                        {wine.glass ? `$${wine.glass} / $${wine.bottle}` : `Bottle $${wine.bottle}`}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-ink/65">
                      <span>
                        {wine.producer}
                        {wine.region && <> &middot; {wine.region}</>}
                      </span>
                      <WineBadges organic={wine.organic} vegan={wine.vegan} />
                    </div>
                    <p className="text-[0.93rem] leading-relaxed text-ink/65">
                      {wine.notes}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <p className="mt-6 text-sm text-ink/65">
            Glass / bottle pricing. Wines marked organic or vegan are noted on
            the printed list.
          </p>
        </section>

        {/* Zero proof */}
        <section id="zero-proof" className="anchor-offset mt-16">
          <SectionHeading title="Zero proof" />
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink/65">
            Mocktails for the table, craft root beer on tap, and everything the
            kids could want.
          </p>
          <DrinkLists sections={zeroProof} />
        </section>

        <div className="mt-16 rounded-panel border border-ink/12 bg-cream-dim p-8 text-center sm:p-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Something to go with it
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.98rem] leading-relaxed text-ink/65">
            The kitchen runs until close, and the nuts are roasted right
            here.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/menu" className="btn-primary">
              See the menu
            </Link>
            <Link href="/reservations" className="btn-secondary">
              Book a party
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
