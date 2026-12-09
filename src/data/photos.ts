/**
 * PHOTOS
 *
 * One command per shot: `node tools/ingest-photo.mjs <file> <slug>` rotates
 * it, drops the EXIF (phone photos carry a GPS fix), resizes to 1600px and
 * writes public/photos/<slug>.jpg. Then set `src` below. Entries with
 * src: null render a styled placeholder naming the shot, which is for a slot
 * that is wired into a page ahead of its file; nothing on the live pages
 * waits on a photograph now, and the shot list lives in the README.
 *
 * `position` is the CSS object-position for the crop. Every plate shot so far
 * is a portrait phone photo taken on the sidewalk, storefront in the top half
 * and the food in the bottom, so the default centre crop would frame the
 * brick sill and lop the plate. Each one says where its subject sits instead.
 *
 * The kitchen shots are Cascarelli's own (August 2026, shot out front of
 * 103 E Main). Dish names on the cards are descriptive; where the menu lists
 * the dish by name, that name is used and should be confirmed with Ryan,
 * same as the rest of the menu.
 */

export type Photo = {
  src: string | null;
  alt: string;
  brief: string;
  /** CSS object-position for the crop. Defaults to centre. */
  position?: string;
};

export const photos = {
  /* ── The kitchen, photographed ─────────────────────────────────────── */

  pizza: {
    src: "/photos/pizza.jpg",
    alt: "A whole chicken and mushroom pizza on a tray, held outside Cascarelli's front door",
    brief: "A whole pizza, overhead or three quarter, natural light",
    position: "50% 86%",
  } satisfies Photo,

  calzone: {
    src: "/photos/calzone.jpg",
    alt: "A golden baked calzone dusted with Parmesan, with a cup of marinara",
    brief: "A calzone, cut open, with the marinara",
    position: "50% 78%",
  } satisfies Photo,

  flatbread: {
    src: "/photos/flatbread.jpg",
    alt: "A flatbread topped with lettuce, diced tomato, Parmesan and a ranch drizzle",
    brief: "A flatbread, three quarter angle",
    position: "50% 80%",
  } satisfies Photo,

  steakAlfredo: {
    src: "/photos/steak-alfredo.jpg",
    alt: "Seared steak over fettuccine alfredo with shaved Parmesan, basil and garlic toast",
    brief: "The steak alfredo, three quarter angle",
    position: "50% 82%",
  } satisfies Photo,

  cheeseBread: {
    src: "/photos/cheese-bread.jpg",
    alt: "Pull-apart cheese bread in garlic butter with a cup of marinara",
    brief: "Annie's Bread, pulled apart so the cheese shows",
    position: "50% 84%",
  } satisfies Photo,

  burger: {
    src: "/photos/burger.jpg",
    alt: "A bacon cheeseburger on a brioche bun with seasoned fries",
    brief: "The burger and fries, three quarter angle",
    position: "50% 84%",
  } satisfies Photo,

  /* Sent by the owners in December 2026, the bowl held up in front of the
     hours sign by the door. It is the Chicken Caprese Pasta by the menu's
     own description: cavatappi, pesto, grilled chicken, diced tomato,
     balsamic glaze. */
  chickenCapresePasta: {
    src: "/photos/chicken-caprese-pasta.jpg",
    alt: "Chicken Caprese Pasta: cavatappi in pesto with grilled chicken, diced tomato, basil and a balsamic drizzle, with garlic toast, held up outside Cascarelli's",
    brief: "The Chicken Caprese Pasta, three quarter angle",
    position: "50% 82%",
  } satisfies Photo,

  /* ── The holiday cocktails ────────────────────────────────────────────
     The owners' own photographs, December 2026, each a drink on the brick
     sill by the front window beside a little tinsel tree, with the drink's
     name printed across the top. They come in cropped below that printed
     name (the card says it underneath) to a 4:5 frame. The bar.ts helper
     holidayPhoto() finds each one by the drink's name. */

  santasSangria: {
    src: "/photos/santas-sangria.jpg",
    alt: "Santa's Sangria, a deep red drink in a stemmed glass with orange, cranberries and rosemary",
    brief: "Santa's Sangria",
    position: "50% 40%",
  } satisfies Photo,

  merryBerryMule: {
    src: "/photos/merry-berry-mule.jpg",
    alt: "Merry Berry Mule in a hammered metal mug with cranberries, lime and rosemary",
    brief: "Merry Berry Mule",
  } satisfies Photo,

  mistletoeMargarita: {
    src: "/photos/mistletoe-margarita.jpg",
    alt: "Mistletoe Margarita, a red drink over ice with a sugared rim, cranberries, lime and rosemary",
    brief: "Mistletoe Margarita",
  } satisfies Photo,

  polarEspressoMartini: {
    src: "/photos/polar-espresso-martini.jpg",
    alt: "The Polar-Espresso Martini with a foamy top, red sprinkles and a candy cane",
    brief: "The Polar-Espresso Martini",
  } satisfies Photo,

  eggnogMartini: {
    src: "/photos/eggnog-martini.jpg",
    alt: "Eggnog Martini dusted with cinnamon",
    brief: "Eggnog Martini",
  } satisfies Photo,

  peppermintWhiteRussian: {
    src: "/photos/peppermint-white-russian.jpg",
    alt: "Peppermint White Russian topped with whipped cream, red sugar and a candy cane",
    brief: "Peppermint White Russian",
  } satisfies Photo,

  /* ── The place ─────────────────────────────────────────────────────────
     Supplied by the owners, November 2026. The first photographs on the
     site that are not of a plate. The storefront is a tall frame and runs
     at two crops: whole, where a column has the height for it, and cut to
     the awning (pass position="50% 55%") where it sits in a wide slot. The
     neon shot arrived with a white band across the top, trimmed on the way
     in. Both came through a phone at 1284px wide; if the photographer's
     originals turn up, re-run them through tools/ingest-photo.mjs under
     the same slugs. */

  storefront: {
    src: "/photos/storefront.jpg",
    alt: "The front of Cascarelli's on Main Street: a red brick building with a black awning lettered Cascarelli's of Homer, since 1935",
    brief: "The front of the building from the sidewalk, awning and door in frame",
    position: "50% 65%",
  } satisfies Photo,

  neonSign: {
    src: "/photos/neon-sign.jpg",
    alt: "The Cascarelli's Pizza neon sign glowing on the dining room wall, beside a framed portrait and stained glass lamps",
    brief: "The neon sign in the dining room, lit",
    position: "42% 50%",
  } satisfies Photo,
} as const;

export type PhotoKey = keyof typeof photos;
