import Link from "next/link";
import HolidayHours from "@/components/HolidayHours";
import OpenNow from "@/components/OpenNow";
import MapCard from "@/components/MapCard";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { barData } from "@/data/liveBar";
import { site, fullAddress, hoursSummary, mapsUrl, phoneNoWrap } from "@/data/site";
import { bestSellers, nuts, nutPrices, drinks } from "@/data/menu";
import { holidayPhoto } from "@/data/bar";
import type { PhotoKey } from "@/data/photos";

/**
 * One ground, the whole page: ink. The type and a hairline do the
 * sectioning, the way Copper does.
 *
 * Fourth pass, November 2026, after the owners sent the first photographs
 * of the place itself. The desktop page had gone lopsided: a hero whose
 * photograph ran off the right edge at full screen height while its text
 * sat in the page column, and then the same heading-left, list-right shape
 * four sections running. Now everything keeps the page column, and each
 * section has its own shape:
 *
 *   hero      words left, the neon right
 *   holiday   the season's cocktails, three across (only while on)
 *   kitchen   three plates across
 *   story     the storefront left, one paragraph right
 *   nuts      words left, the six of them right
 *   bar       the handles left, words right
 *   visit     find us, reservations, the map
 *
 * The neon sign leads because it is the best photograph they have and it
 * says the name. The pizza that used to own the hero is one scroll down,
 * first of the three plates.
 */

/** How many handles the homepage names before pointing at the full list. */
const TAP_PREVIEW = 6;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow text-gold">{children}</p>;
}

function Rule() {
  return <hr className="border-cream/10" />;
}

export default async function Home() {
  /* The same feed /drinks renders from, with the same fallback: if the bar's
     board cannot be reached this is the snapshot in bar.ts, never a gap. */
  const { taps, holiday } = await barData();
  const pouring = taps.slice(0, TAP_PREVIEW);
  /* While the holiday cocktails are on, three of their photographs sit just
     under the opening. Out of season the list is empty and the row is not drawn. */
  const holidayShots = holiday
    .map((d) => ({ name: d.name, photo: holidayPhoto(d.name) }))
    .filter((d): d is { name: string; photo: PhotoKey } => d.photo !== null)
    .slice(0, 3);

  return (
    <div className="bg-ink text-cream">
      {/* Hero. The words come first in the source, so the heading is the
          first thing a screen reader and a search engine meet. On a phone
          the neon is lifted above them: it is the name in lights and it
          costs a quarter of the first screen. From lg up the two sit side
          by side inside the page column.

          The photograph runs WHOLE, in its own five-by-three shape, and its
          column is sized so that it is never painted wider than the file
          has pixels: the file is 1284px across and the column tops out at
          572 CSS px, which is 1144 on a retina screen. The first version of
          this hero stretched the frame to the height of the words. That
          cropped a third off its sides and scaled what was left past the
          width the browser had been told to fetch for, so every desktop
          got a small file blown up. It looked exactly as bad as that
          sounds. If the photographer's original arrives, the column can
          grow. */}
      <section className="grain grain-dark relative isolate overflow-hidden">
        <div className="relative mx-auto grid max-w-6xl gap-7 px-5 pb-12 pt-5 sm:px-8 sm:pt-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-10 lg:py-20">
          <div className="hero-in flex flex-col justify-center">
            <Eyebrow>Homer, Michigan &middot; Since {site.established}</Eyebrow>
            {/* Non-breaking hyphens: the line used to split at "one-of-a-".
                The sizes are set so the phrase fits its column whole, from a
                320px phone to the two-column layout. */}
            <h1 className="mt-5 text-balance font-display text-[clamp(2.25rem,11vw,4.5rem)] font-semibold leading-[0.95] text-cream lg:text-[clamp(2.75rem,5vw,3.9rem)]">
              A one&#8209;of&#8209;a&#8209;kind pizza restaurant
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/75 sm:mt-6">
              Homemade pizzas, sandwiches, burgers, soups and salads, made with
              fresh, locally sourced ingredients. Twenty taps, all of them Michigan
              but the PBR. And the world famous specialty nuts, roasted here
              since the 1930s.
            </p>
            {/* From sm up the buttons keep their words on one line. Between
                lg and xl the words column is narrower than the pair, so
                there they stack at full width rather than wrap unevenly. */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
              <a href={site.phoneHref} className="btn-primary sm:whitespace-nowrap">
                Call to Order {phoneNoWrap}
              </a>
              <Link href="/menu" className="btn-outline sm:whitespace-nowrap">
                See the Menu
              </Link>
            </div>
            {/* Open or closed is in the strip above the header from md up,
                so it is said here only where that strip is not shown. */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/60">
              <span className="md:hidden">
                <OpenNow tone="light" />
              </span>
              <span>
                <span className="font-semibold text-cream">{site.reviews.rating}</span> stars across{" "}
                {site.reviews.count} reviews
              </span>
            </div>
          </div>

          <Photo
            name="neonSign"
            ratio="cinema"
            priority
            quality={90}
            sizes="(min-width: 1152px) 572px, (min-width: 1024px) 52vw, 100vw"
            className="order-first lg:order-none"
          />
        </div>
      </section>

      {/* The three facts, in one hairline row. */}
      <section className="border-y border-cream/10">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 text-[0.95rem] sm:px-8 md:grid-cols-3">
          <div>
            <Eyebrow>Hours</Eyebrow>
            <p className="mt-1.5 text-cream/75">
              Mon to Thu 11am to 9pm &middot; Fri and Sat until 10pm &middot; Sun from 12pm
            </p>
            <HolidayHours tone="dark" className="mt-3" />
          </div>
          <div>
            <Eyebrow>Find us</Eyebrow>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block text-cream/75 underline decoration-cream/25 underline-offset-4 hover:text-gold"
            >
              {fullAddress}
            </a>
          </div>
          <div>
            <Eyebrow>Reservations</Eyebrow>
            <Link
              href="/reservations"
              className="mt-1.5 inline-block text-cream/75 underline decoration-cream/25 underline-offset-4 hover:text-gold"
            >
              Holiday parties and groups of {site.reservations.min} to {site.reservations.max}
            </Link>
          </div>
        </div>
      </section>

      {/* The holiday cocktails, while the bar has them on: the one thing on
          the page that is new this month, so it comes before the standing
          sections rather than at the foot of the bar (it sat on screen ten
          of twelve on a phone). Out of season the list is empty and the
          whole section is skipped. */}
      {holidayShots.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>For the holidays</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
                Holiday cocktails
              </h2>
            </div>
            <Link href="/drinks#holiday" className="btn-outline btn-sm">
              See all {holiday.length}
              <span aria-hidden>&rarr;</span>
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-6">
            {holidayShots.map((d, i) => (
              <Reveal as="li" key={d.name} delay={i * 90}>
                <Link href="/drinks#holiday" className="group block">
                  <Photo
                    name={d.photo}
                    ratio="tall"
                    tone="dark"
                    sizes="(min-width: 1152px) 22rem, 31vw"
                  />
                  <span className="mt-3 block font-display text-sm font-semibold leading-tight sm:text-xl">
                    {d.name}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <hr className="mt-14 border-cream/10 sm:mt-20" />
        </section>
      )}

      {/* The kitchen: three plates, no cards, ahead of the history. Someone
          who opens a restaurant's site is deciding what to eat. The frames
          are square now; at four by three they were a strip on a wide
          screen. */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>From the kitchen</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
              What&rsquo;s good here
            </h2>
          </div>
          <Link href="/menu" className="btn-outline btn-sm">
            Full menu
            <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {bestSellers.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 90}>
              {item.photo && (
                <Photo
                  name={item.photo}
                  ratio="feature"
                  sizes="(min-width: 1152px) 22rem, (min-width: 768px) 33vw, 100vw"
                  className="md:aspect-square"
                />
              )}
              <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">{item.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-cream/65">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* The story, beside the building it happened in. One paragraph and
          the way to the rest: the year-by-year timeline used to run here as
          well, two phone screens that the About page already tells in full
          (December 2026). The storefront is cut to the awning, which is the
          part that says the name and the year. */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Rule />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <Photo
              name="storefront"
              ratio="wide"
              position="50% 55%"
              sizes="(min-width: 1152px) 34rem, (min-width: 1024px) 46vw, 100vw"
            />
          </Reveal>

          <Reveal delay={120}>
            <Eyebrow>Since 1935</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
              Ninety years on the corner of Main
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">
              Four generations of the Cascarelli family have run this room.
              Frank came to Homer in 1935, Bob put pizza on the menu in 1965,
              and today Ryan and Erin own and run it together. People drive in
              from across Michigan and northern Indiana, and they have for a
              long time.
            </p>
            <Link href="/about" className="btn-outline mt-8">
              Our story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The nuts. Nobody else has these. Priced here from the printed menu
          and ordered by phone: the owners will not be watching a website or
          an inbox for orders, so there is no cart (Erin, November 2026). */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Rule />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Since the 1930s</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
              {nuts.heading}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">{nuts.blurb}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={site.phoneHref} className="btn-primary sm:whitespace-nowrap">
                Call to Order {phoneNoWrap}
              </a>
              <Link href="/nuts" className="btn-outline sm:whitespace-nowrap">
                See the prices
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {nutPrices.rows.map((row) => (
                <li key={row.name} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-xl font-semibold">{row.name}</span>
                  <span className="shrink-0 text-right text-sm text-cream/60">
                    from{" "}
                    <span className="font-display text-lg font-semibold text-gold">
                      {row.prices[0]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* The bar. It was a column of words with half the screen empty beside
          it; now the first handles on the wall are named, from the same
          board the drinks page reads. Mirrored against the nuts above it,
          list on the left, so the two do not read as one section twice. On
          a phone the words still come first. */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Rule />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>At the bar</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
              {drinks.drafts.heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">{drinks.drafts.blurb}</p>
            <p className="mt-4 font-semibold text-gold">{drinks.toGo}</p>
            <Link href="/drinks" className="btn-outline mt-8">
              On tap right now
              <span aria-hidden>&rarr;</span>
            </Link>
          </Reveal>
          <Reveal delay={120} className="lg:order-first">
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {pouring.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-6 py-4">
                  <span>
                    <span className="block font-display text-xl font-semibold">{t.name}</span>
                    <span className="mt-0.5 block text-sm text-cream/60">{t.brewery}</span>
                  </span>
                  {t.abv && <span className="shrink-0 text-sm text-cream/60">{t.abv}</span>}
                </li>
              ))}
            </ul>
            {taps.length > pouring.length && (
              <p className="mt-4 text-sm text-cream/60">
                And {taps.length - pouring.length} more handles.{" "}
                <Link href="/drinks#taps" className="tap font-semibold text-gold hover:underline">
                  See the whole wall
                </Link>
              </p>
            )}
          </Reveal>
        </div>

      </section>

      {/* Visit: where, whether a group can book, and the map, in three
          columns. Reservations was a section of its own with one sentence in
          it; here it sits beside the hours it depends on, and the phone is
          still the whole call to action, as the owners asked. */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Rule />
        <div className="mt-10">
          <Eyebrow>Visit</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] sm:text-5xl">
            Downtown Homer
          </h2>
        </div>

        {/* Three across only from xl: between 1024 and 1280 the map column
            was narrower than its own two buttons, so there the map takes
            the full row under the other two. */}
        <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.25fr]">
          <dl className="space-y-6">
            <div>
              <dt className="eyebrow text-cream/55">Address</dt>
              <dd className="mt-1.5">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-2xl font-semibold underline decoration-gold/40 underline-offset-4 hover:text-gold"
                >
                  {fullAddress}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-cream/55">Phone</dt>
              <dd className="mt-1.5">
                <a href={site.phoneHref} className="font-display text-2xl font-semibold hover:text-gold">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-cream/55">Hours</dt>
              <dd className="mt-2 space-y-1.5">
                {hoursSummary.map((row) => (
                  <p key={row.label} className="flex justify-between gap-6 text-[0.95rem]">
                    <span className="text-cream/60">{row.label}</span>
                    <span className="font-semibold">{row.value}</span>
                  </p>
                ))}
                <div className="pt-3">
                  <OpenNow tone="light" />
                </div>
              </dd>
            </div>
          </dl>

          <Reveal>
            <p className="eyebrow text-cream/55">
              Groups of {site.reservations.min} to {site.reservations.max}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold">Reservations</h3>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-cream/75">
              Booking a holiday party or bringing a large group? The banquet
              room and the patio are yours for the asking. Call here.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a href={site.phoneHref} className="btn-primary">
                Call {phoneNoWrap}
              </a>
              <Link href="/reservations" className="btn-outline">
                How it works
              </Link>
            </div>
          </Reveal>

          <MapCard className="md:col-span-2 xl:col-span-1" />
        </div>
      </section>
    </div>
  );
}
