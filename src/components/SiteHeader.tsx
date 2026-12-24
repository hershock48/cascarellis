"use client";

import Image from "next/image";
import { realignHash } from "@/lib/realignHash";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import OpenNow from "./OpenNow";
import { site, phoneNoWrap } from "@/data/site";

/** Mirrors the nav on their current site, consolidated where it was redundant. */
const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/drinks", label: "Drinks" },
  { href: "/nuts", label: "Nuts" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  // Close the mobile menu when the route changes. Done the way React asks for
  // "adjust state when a prop changes": compare against the last seen path
  // during render, and React re-renders immediately with the menu shut,
  // rather than an effect that paints the open menu once and then closes it.
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setOpen(false);
  }

  // Shadow appears once the header is no longer at the top of the page.
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Publish the real header height as --header-h. The header is 74px on
   * mobile and 115px once the utility strip appears, so anything that has to
   * sit below it (the menu sub nav, anchor scroll offsets) reads this instead
   * of guessing. Measuring means it stays correct if the header ever changes.
   */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () =>
      document.documentElement.style.setProperty(
        "--header-h",
        `${Math.round(el.getBoundingClientRect().height)}px`,
      );
    apply();
    realignHash();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* On a phone the utility strip below is hidden, so open-or-closed
          showed only on the homepage and inside the drawer. This line heads
          every page instead. It sits above the sticky header and scrolls
          away with the page, so it costs no screen once someone is reading.
          An aside with a name, because it is outside the header and content
          outside every landmark is skipped by screen reader navigation. */}
      <aside aria-label="Open or closed" className="bg-ink text-cream md:hidden">
        <div className="px-5 py-2 sm:px-8">
          <OpenNow tone="light" />
        </div>
      </aside>
      <header
        ref={ref}
        data-stuck={stuck ? "" : undefined}
        className="site-header sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md"
      >
        {/* Utility strip: hours and phone on every page, per current best practice. */}
        <div className="hidden bg-ink text-cream md:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-8 py-2 text-[0.8rem]">
            <OpenNow tone="light" />
            <div className="flex items-center gap-6">
              <span className="text-cream/70">{site.address.street}, Homer</span>
              <a href={site.phoneHref} className="font-semibold hover:text-gold">
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
          {/* min-w-0 + truncate make the lockup the flexible element: under
              width pressure (320px) the tagline clips with an
              ellipsis instead of the row overflowing the page. */}
          <Link href="/" className="group flex min-w-0 items-center gap-3 leading-none">
            {/* Their round badge, the one that heads the printed menu, with
                the tomato in red (November 2026, the owners' pick over the
                script wordmark that sat here for a week). At this size the
                badge is a seal, not something to read, so the name is
                lettered beside it and the place and year sit under that. */}
            <Image
              src="/brand/badge-ink.png"
              alt=""
              width={720}
              height={661}
              sizes="4rem"
              priority
              className="h-[3.25rem] w-auto shrink-0 sm:h-16"
            />
            <span className="block min-w-0">
              <span className="block truncate font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                Cascarelli&rsquo;s
              </span>
              <span className="mt-1 block truncate text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-red">
                Homer, Michigan
                <span className="max-[379px]:hidden"> &middot; Est. 1935</span>
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link relative text-[0.95rem] font-medium transition-colors hover:text-red ${
                    active ? "text-red" : "text-ink/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="btn-primary btn-sm hidden md:inline-flex"
            >
              {/* The number, not "Call to Order": on a computer a tel: link
                  dials nothing, so the button has to be readable as well as
                  clickable. Phones get the bar at the foot of the screen. */}
              Call {phoneNoWrap}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-sm border border-ink/15 text-ink lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 block h-[2px] w-5 rounded bg-current transition-transform duration-200 ${
                    open ? "top-[6px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[2px] w-5 rounded bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-5 rounded bg-current transition-transform duration-200 ${
                    open ? "top-[6px] -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t border-ink/10 bg-cream lg:hidden">
            <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
              <ul className="divide-y divide-ink/10">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-4 font-display text-2xl font-medium text-ink"
                    >
                      {item.label}
                      <span aria-hidden className="text-red">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-4 py-5">
                <OpenNow />
                <a
                  href={site.phoneHref}
                  className="btn-primary w-full"
                >
                  Call to Order {phoneNoWrap}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
