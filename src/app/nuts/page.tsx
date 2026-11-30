import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { nutPrices } from "@/data/menu";
import { site, phoneNoWrap } from "@/data/site";
import { chapters } from "@/data/story";

export const metadata: Metadata = {
  title: "World Famous Specialty Nuts",
  description:
    "Cascarelli's roasted peanuts, cashews, macadamias and maple glazed pecans, with prices. Call (517) 568-3502 to order.",
  alternates: { canonical: "/nuts" },
};

/**
 * Prices and a phone number. There is no cart on purpose: the owners will
 * not have anyone watching a website or an inbox often enough to fill online
 * orders (Erin, November 2026), so nuts are ordered by calling. Online
 * ordering is planned for later and will come back as part of the ordering
 * system, not as a patch on this page. The prices are not typed here: they
 * are the printed menu's, read from src/data/menu.ts.
 */
const pushcart = chapters.find((c) => c.year === "1897");

export default function NutsPage() {
  return (
    <>
      <PageHero
        kicker="Roasted in Homer since the 1960s"
        title="World famous specialty nuts"
        intro="Fresh roasted daily using a method unchanged by the Cascarelli family for over 90 years."
      />

      <section
        id="prices"
        className="grain anchor-offset-plain relative overflow-hidden bg-cream-dim"
      >
        <div className="relative mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          {/* The peanut chef stands beside The Nuts on their printed menu, and
              he stands beside the prices here. Decorative, so no alt. */}
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="eyebrow text-red">The nuts</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Prices
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">
                By the quarter pound, the half pound and the pound.
              </p>
            </div>
            <Image
              src="/brand/chef.png"
              alt=""
              width={647}
              height={900}
              sizes="9rem"
              className="hidden h-44 w-auto shrink-0 sm:block"
            />
          </div>

          <Reveal>
            <table className="mt-10 w-full border-collapse text-left">
              <caption className="sr-only">Nut prices by size</caption>
              <thead>
                <tr className="border-b border-ink/25">
                  <th scope="col" className="eyebrow pb-3 text-ink/60">
                    Nut
                  </th>
                  {nutPrices.sizes.map((size) => (
                    <th
                      key={size}
                      scope="col"
                      className="eyebrow whitespace-nowrap pb-3 pl-3 text-right text-ink/60"
                    >
                      {size}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {nutPrices.rows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" className="py-4 pr-3 text-left align-top font-normal">
                      <span className="block font-display text-xl font-bold tracking-tight">
                        {row.name}
                      </span>
                      {row.note && (
                        <span className="mt-0.5 block text-sm text-ink/65">{row.note}</span>
                      )}
                    </th>
                    {row.prices.map((price, i) => (
                      <td
                        key={i}
                        className="whitespace-nowrap py-4 pl-3 text-right align-top font-display text-lg font-bold tabular-nums text-red"
                      >
                        {price}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          {nutPrices.extras.map((item) => (
            <div
              key={item.name}
              className="mt-2 flex items-baseline justify-between gap-6 border-t border-ink/25 pt-5"
            >
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">{item.name}</h3>
                {item.description && (
                  <p className="mt-0.5 text-sm text-ink/65">{item.description}</p>
                )}
              </div>
              {item.price && (
                <span className="shrink-0 font-display text-lg font-bold tabular-nums text-red">
                  {item.price}
                </span>
              )}
            </div>
          ))}

          <div className="mt-12 border-t border-ink/25 pt-10 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <p className="font-display text-2xl font-semibold leading-snug sm:max-w-md sm:text-3xl">
              To order, call {phoneNoWrap}.
            </p>
            <a href={site.phoneHref} className="btn-primary mt-6 sm:mt-0 sm:shrink-0">
              Call {phoneNoWrap}
            </a>
          </div>
        </div>
      </section>

      {pushcart && (
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-red">Roasted here</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              It started on a pushcart in Albion
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/70">{pushcart.body}</p>
            <Link href="/about" className="btn-secondary mt-7">
              Read the family story
            </Link>
          </Reveal>
        </section>
      )}
    </>
  );
}
