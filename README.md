# Cascarelli's of Homer

A rebuild of the website for Cascarelli's of Homer, 103 E Main Street,
Homer, Michigan, live at cascarellisofhomer.com since 6 December 2026. Built by
[Glazed Web](https://glazedweb.com).

## Approach

Keep their brand, fix the execution. Every heading, claim and category comes
from Cascarelli's own site. Nothing about the business was reinvented.

Their words, used as written or lightly tightened:

- "A one-of-a-kind pizza restaurant"
- "A far reaching reputation for terrific food and superb service"
- Twenty taps, every handle Michigan but the PBR, one craft soda and one cider
  among them (Ryan, November 2026; their old site said "19 of them")
- "World famous specialty nuts"
- "Pick up draft beer or wine to go"
- Reservations for groups of 8 to 45, banquet room and patio

## What the current site is losing them

- **No working HTTPS.** The certificate fails hostname verification, so
  browsers flag the site as Not Secure and link previews do not render when
  someone shares it. It is severe enough that automated clients cannot fetch
  robots.txt.
- **A Memorial Day notice from 2023** still live on the contact page.
- **No ordering call to action.** Phone number is in the header, but nothing
  drives to it.
- **Menu not on their own domain**, so Sirved, MenuPix, Zmenu and Restaurantji
  rank for their food instead of them.
- **The banquet room and the patio are buried.** These are booking drivers
  and they are barely mentioned.

## Conversion patterns applied

Based on current restaurant web practice, where 70%+ of traffic is mobile:

- Call to Order above the fold on every page, plus a persistent sticky bar on
  mobile that never scrolls away
- Food photography above the fold, the single highest impact asset
- A "What's good here" block answering the first question every new visitor has
- HTML menu, not a PDF, so it can be indexed and read on a phone
- Hours, address and a tappable phone number on every page
- Live open/closed status computed in America/Detroit
- Restaurant JSON-LD with hours, rating, reservations and menu URL

## The design, third pass

The second pass read as a cartoon, and the owner said so. What made it one,
and what replaced it:

- **Devices.** A cheese drip with falling drops, a drawn pizza pulling a
  slice off the badge, a scrolling ticker, bouncing cards and a tilting
  logo. All gone. The badge is a seal in the story block, not a stage.
- **Shapes.** Pill buttons and 28px panels everywhere. Corners are 3px now,
  and the only circles are the badge and the open-now dot. Hairlines do the
  work boxes did.
- **Colour.** Oxblood, cream, basil green and cheese yellow together are the
  Italian-flag pizzeria cliché. The page runs ink, cream and oxblood; gold
  is a hairline and an eyebrow, never a ground. One ground per page: the
  home, About and Reservations pages are ink, and the menu, drinks, nuts and
  contact pages are cream because menus read better there.
- **Type.** Barlow Condensed in caps for display, Inter for reading. The
  badge is lettered in a condensed gothic and the headings match it; their
  printed menu sets its section signs the same way.
- **Layout.** Everything on the homepage keeps the page column, and each
  section has its own shape: the hero is words beside the neon sign, the
  kitchen is three plates across, the story sits beside the storefront, the
  nuts are words then a list, the bar is a list then words, and Visit is
  three columns (find us, reservations, the map). An earlier version ran a
  full-height photograph off the right edge and then the same heading-left,
  list-right shape four times, which read as lopsided on a desktop. Nothing
  on a live page waits on a photograph that has not been taken.

The site is still Cascarelli's: every claim and heading is theirs. What
changed is the register.

## Stack

Next.js 16 App Router, TypeScript, Tailwind v4. Every page is statically
prerendered; `/` and `/drinks` revalidate every minute from the live bar
feed. There are no route handlers and no server state: the nuts are priced
on the site and ordered by phone. `sharp` ships with Next and is what
`tools/` uses for photos.

## Pages

`/` `/menu` `/drinks` `/nuts` `/reservations` `/about` `/contact` `/employment`

`/events` forwards to `/reservations`. The owners asked for the Events page
and its inquiry form to go (November 2026): holiday parties and large groups
book by phone, and the page says so.

## Editing content

- `src/data/site.ts` — hours, address, phone, socials, reservations
- `src/data/menu.ts` — the whole menu with prices, transcribed from their 2026
  printed menu; the homepage trio; the nut and tap summaries
- `src/data/bar.ts` — the full bar program: taps, the holiday cocktails, wine,
  cocktails, zero proof (the snapshot; `src/data/liveBar.ts` overlays the
  Scooplist feed per section)
- `src/data/site.ts` and `src/lib/siteUrl.ts` — the domain. Everything that
  needs an absolute URL (structured data, the sitemap, share images) asks
  `siteUrl()`, which prefers `NEXT_PUBLIC_SITE_URL`, then the host Vercel is
  serving, then `site.url`.
- `src/data/photos.ts` — photo slots

Change the hours in one place and the header badge, footer, contact table and
JSON-LD all update together.

## Brand files

Three marks, all Cascarelli's own, in `public/brand/`:

- `badge-ink.png` and `badge-cream.png` — the round Homer, Michigan badge that
  heads the printed menu, with the tomato in red. This is the logo: the ink
  one is in the header, the cream one in the footer and as the homepage
  seal, and `public/logo.png` is the ink one on cream for structured data.
  It was supplied as a flat black raster. The red was added by labeling the
  connected shapes in the image and painting the five that make up the
  tomato (`#cc1a33`, the red in their own wordmark file); the stem and the
  lettering are untouched. A vector original from their designer would be
  better, if one exists.
- `wordmark.svg` and `wordmark-cream.svg` — the script over the tomato, from
  their vector PDF. Not on the site at the moment; kept because it is theirs.
- `chef.png` — the peanut chef. He marks dishes that contain nuts, exactly as
  he does on the printed menu, and stands beside the nut prices. He is not used
  anywhere else, on purpose.

The tab icon is the tomato from the wordmark. The old pizza-slice badge is
retired.

Sweet Treats and the live piano came off the site in November 2026 at the
owners' request. Neither is on the 2026 printed menu.

## Photos

Six kitchen shots are in, all Cascarelli's own, taken out front in August
2026: the pizza, a calzone, a flatbread, the steak alfredo, the cheese bread
and the burger. They run on the homepage ("What's good here") and beside the
first dishes of their sections on `/menu`, and the pizza is the link card
every share shows.

One command per new shot, then one line:

```bash
node tools/ingest-photo.mjs ~/Downloads/IMG_1234.jpg taps
# writes public/photos/taps.jpg: rotated, EXIF stripped, 1600px, JPEG q82
```

then set `src: "/photos/taps.jpg"` on that slot in `src/data/photos.ts`.
Each slot carries a `position` for the crop, because every plate shot has
the storefront in the top half and the food in the bottom. Empty slots render
a styled placeholder naming the shot, so the layout never shifts. If the
pizza is ever reshot, `node tools/og-card.mjs` re-cuts the link card.

Two photographs of the place came from the owners in November 2026: the
storefront and the neon sign in the dining room. The neon is the homepage
hero, the storefront stands beside the story there and over the map on
`/contact`, and `/about` leads with both. They arrived at phone resolution,
1284px wide. The hero shows the neon whole, in its own shape, in a column
that tops out at 572px, so it is never painted wider than the file has
pixels, on a retina screen included. That is why it is not larger. With the
photographer's original it could be.

A seventh plate came in December 2026: the Chicken Caprese Pasta, held up
by the hours sign. It sits beside the steak alfredo at the top of Family
Tree on `/menu`, the first section with two photographs; the pair run side
by side at every width, square on a phone.

Still to shoot, in the order they matter: the tap wall, the nuts, the dining
room with people in it, and the banquet room set for a party. Frankie's Pie, the Flat Iron
Steak Salad and the Big T Burger would earn a place on the homepage with a
photo each.

The neon owns the hero, beside the headline rather than behind it, because
the sign sits where words would have to go. On a phone it runs above the
headline. True North measured a problem with photo-above-text heroes
pushing the call to action off the first screen; here the phone's bottom
bar carries Call to Order on every screen, and the hero's own button still
lands on the first screen of a current iPhone. The pizza that had the hero
is first of the three plates, one scroll down.

The homepage names the first six handles on the wall, read from the same
Scooplist feed as `/drinks`, with the same fallback to the snapshot in
`src/data/bar.ts`. That makes `/` revalidate every minute like `/drinks`.

Cascarelli's own photos, from their gallery, Facebook and Instagram
(`@cascarellisofhomer`), are theirs to license. Yelp and Untappd photos belong
to the customers who took them.

## Still needs the owner

1. **The menu is from a proof.** Every item and price on `/menu` was
   transcribed from the two-page 2026 menu proof (watermarked PROOF, printed
   by Gordon Food Service). If anything changes before it goes to print, it
   changes in `src/data/menu.ts`. A few slips in the proof were fixed on the
   way in and are worth fixing in print too: "crushed red pepper mozzarella"
   on The Wild Fire is missing a comma, The Honey Pie ends "hot honey
   drizzled", "jalapenos" on the Dill-icious Pig has no tilde, and the
   Protein price line reads `10" 2.00` without its dash.
2. **The family timeline** is in `src/data/story.ts`: Judy (kitchen, to 1994)
   and Erin Cascarelli-Sullivan (joined Bob and Ryan in 1995, co-owns with
   Ryan). Settled with Kevin on 30 Nov 2026: Judy's chapter says "1970s"
   (the old About page said 1971, the family says 1975), and the fourth
   generation is not named on the site because the family did not ask for it.
3. **Photos** of the taps, the nuts and the banquet room.

## Online ordering for the nuts

There is none, by the owners' decision (Erin, 30 Nov 2026): nobody is
watching a website or an inbox often enough to fill orders, so nuts are
priced on `/nuts` and ordered by calling. They plan online ordering for later.
The cart, the Stripe Checkout route, the order drawer and the shop catalog
were removed in the commit that made this change; the last commit on `main`
that still has them is `b51ed9e`. If online ordering comes back, build it as
part of the ordering system rather than restoring those files: the cart was
a standalone patch, and the owners will want orders to land somewhere a
person sees them.

## Launch

Live on cascarellisofhomer.com since 6 December 2026. Kevin registered the
domain through Vercel (renews yearly, invoiced to the client) and attached it
to the project; www is the primary host and the bare domain forwards to it.

- `NEXT_PUBLIC_SITE_URL=https://www.cascarellisofhomer.com` is set in Vercel
  for production, so the link card, structured data, canonical links and the
  sitemap resolve on it.
- Search engines may index their domain and nothing else. `next.config.ts`
  still sends `X-Robots-Tag: noindex` on every other host this deployment
  answers on (cascarellis.glazedweb.com, cascarellis.vercel.app, previews).
  `src/app/robots.ts` allows crawling and names the sitemap.

Still to do, none of it in this repository:

1. Point whichever domain their old site is on at the new one with a 301.
2. Update the website link on their Google Business Profile and Facebook
   page, and submit the sitemap in Search Console.
3. `STRIPE_SECRET_KEY` is no longer read by anything. Delete it from the
   Vercel project's environment if it is set.

## Holiday and special hours

When the owners close for a day or change hours (Christmas, a private
event, a short day), add a line to `specialHours` in `src/data/site.ts`; the
comment above it has the format. The open-now line on every page, the
holiday hours under the weekly hours (homepage, contact page, footer, shown
from two weeks ahead until the day has passed) and the hours Google is given
all follow it. With the list empty nothing about holidays shows. A malformed
line stops the build rather than putting a wrong "Open now" on the site.

## The bar, the board and a new printed list

The bar lives on the owners' Scooplist board at
`cascarellistaps.glazedweb.com` (`/case` on a phone, PIN-gated), and
`/drinks` and the homepage read it every minute. `src/data/bar.ts` is the
snapshot the site falls back to.

When the owners hand over a new printed tap list:

1. Retranscribe `tapList` (and `holidayCocktails`, in season) in
   `src/data/bar.ts`, and move `BAR_SNAPSHOT_AS_OF` to today. The site shows
   the new list as soon as it deploys, because the board has not changed
   since that date.
2. Push it to the board, the same day: `tools/populate-scooplist.mjs` with
   `--only taps,holiday --replace` (the header has the command; it needs the
   PIN in your own terminal, and `--dry-run` shows the changes first). From
   then on the board is the source again, and the owners keep it current.

The holiday cocktails (December 2026) are their own board, `holiday`, in
`SCOOPLIST_CATEGORIES` on the `cascarellis-taps` project. While it has drinks
on it, `/drinks` opens with them and the homepage shows three; once the bar
takes them all off, both disappear. Their photographs match by name in
`holidayPhoto()` in `bar.ts`. They were launched without prices; a price set
on the drink in Scooplist appears on the site by itself.

## Running it

```bash
npm install
npm run dev
npm run build
```
