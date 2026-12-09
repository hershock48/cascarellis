/**
 * BAR DATA
 *
 * Transcribed from photos of the printed in-house menus: the clipboard drink
 * menu and the Imperial Beverage wine list (August 2026), and the tap list
 * (front and back, December 2026). The tap list rotates constantly, so treat
 * it as a snapshot, not gospel. Prices are as printed. Update here and every
 * page renders the change.
 *
 * The live site reads the bar from Scooplist (liveBar.ts) and falls back to
 * this file. tools/populate-scooplist.mjs pushes this file into Scooplist.
 */

import type { PhotoKey } from "@/data/photos";

export type Tap = {
  name: string;
  brewery: string;
  abv?: string;
  local?: boolean;
  /** The printed tap list's line under the beer, in their words. */
  note?: string;
  /** Last call — still pouring, but the keg is nearly blown. Only ever set
      by the live feed (liveTaps.ts); the static snapshot cannot know it. */
  low?: boolean;
};

/**
 * When the snapshots below were transcribed. liveBar.ts shows the live board
 * only once it has changed since then, so a new printed list goes on the
 * site the day it is transcribed, and the board takes over again the moment
 * anyone puts a drink on or takes one off. Move it whenever tapList or
 * holidayCocktails is retranscribed.
 */
export const BAR_SNAPSHOT_AS_OF = Date.UTC(2026, 11, 9, 5); // 9 Dec 2026, midnight in Homer

/**
 * The printed tap list, December 2026, front then back, in its order, with
 * its names, ABVs and descriptions as printed. Twenty handles.
 * `local` marks the hometown pours: the print reads "Odd Brothers (Homer,
 * MI)" on both of them, so the badge is sourced, not assumed.
 * `formerly` is the name the same beer had on the August board; the sync
 * script renames that library entry rather than adding a second one.
 */
export const tapList: (Tap & { formerly?: string })[] = [
  {
    name: "M-43 IPA",
    brewery: "Old Nation Brewery",
    abv: "6.8%",
    note: "This beer is the perfect mix of top-grade malt, hops & MI water. Citrus and tropical notes of Pineapple, Mango and Grapefruit.",
  },
  {
    name: "Daily Grind",
    brewery: "Pigeon Hill Brewing Company",
    abv: "5.0%",
    note: "American Blonde/Golden Ale. Brewed with snickerdoodle coffee from Magnum Coffee. Balanced flavor of coffee, hazelnut & cinnamon.",
  },
  {
    name: "Low Hanging Fruit",
    brewery: "Ore Dock Brewing Company",
    abv: "6.5%",
    note: "Fresh Michigan Blueberry Cream Ale. Lots of Flavor!",
  },
  {
    name: "Salted Caramel Porter",
    brewery: "Pigeon Hill Brewing Company",
    abv: "6.0%",
    note: "Light bodied American porter blended with caramel and salt. Delicious!",
  },
  {
    name: "Vanilla Java Porter",
    brewery: "Atwater Brewery",
    abv: "5.0%",
    note: "English style porter with a sweet-vanilla coffee house java.",
  },
  {
    name: "Dirty Blonde",
    brewery: "Atwater Brewery",
    abv: "4.5%",
    note: "Wheat Ale brewed with orange peel and coriander.",
  },
  {
    name: "Darkhorse Raspberry",
    brewery: "Darkhorse Brewery",
    abv: "5.0%",
    note: "Raspberry fruit ale",
  },
  {
    name: "English Drizzle",
    brewery: "Ramshackle Brewery",
    abv: "7.1%",
    note: "English IPA that stands out with its rich toffee and caramel flavors. Gluten Free",
  },
  {
    name: "Fistfull of Cherries Cider",
    brewery: "Odd Brothers",
    abv: "6.5%",
    local: true,
    note: "Small batch cherry-infused sweet hard cider.",
  },
  { name: "Papa Swope's N/A Rootbeer", brewery: "Odd Brothers", local: true },
  {
    name: "Fudgie Oatmeal Stout",
    brewery: "Big Lake Brewery",
    abv: "6.0%",
    note: "Oatmeal stout Blended with cocoa nibs and vanilla beans.",
  },
  {
    name: "Rubaeus (Nitro)",
    formerly: "Rubaeus on Nitro",
    brewery: "Founder's Brewery",
    abv: "5.7%",
    note: "Nitro Rubaeus tastes like a smooth, creamy and vibrant raspberry milkshake combined with a tart, refreshing fruit ale.",
  },
  {
    name: "All Day IPA",
    brewery: "Founder's Brewery",
    abv: "4.7%",
    note: "Session IPA with a refreshing crisp taste citrusy aroma with a balanced hop forward flavor.",
  },
  {
    name: "Short's Soft Parade",
    brewery: "Short's Brewing",
    abv: "7.5%",
    note: "A Fruit Ale with blueberries, strawberries, raspberries and blackberries.",
  },
  {
    name: "Short's Pure Michigan Fall IPA",
    brewery: "Short's Brewing",
    abv: "4.1%",
    note: "Seasonal American India Pale Ale brewed with 100% Michigan grown ingredients.",
  },
  {
    name: "Local's Cran-Orange",
    brewery: "Short's Brewing",
    abv: "4.2%",
    note: "Fresh cranberries and orange juice. Fresh & fruity!",
  },
  {
    name: "Bell's Amber Ale",
    formerly: "Bell's Amber",
    brewery: "Bell's Brewery",
    abv: "5.8%",
    note: "A perfect mixture of toasted grain and light caramel notes with a range of floral, citrus and herbal hops.",
  },
  {
    name: "Bell's Two Hearted",
    brewery: "Bell's Brewery",
    abv: "7.0%",
    note: "Piney, Malty and bitter-forward with hints of citrus.",
  },
  {
    name: "Bell's Oberon Eclipse",
    brewery: "Bell's Brewery",
    abv: "6.3%",
    note: "Seasonal fall/winter citrus wheat ale. A darker and richer take on the classic Oberon.",
  },
  {
    name: "Pabst Blue Ribbon",
    brewery: "Pabst Brewing Company",
    abv: "4.7%",
    note: "A Cascarelli tradition since 1935. Back in the day Frank Cascarelli had two tap handles, Pabst Blue Ribbon and Pabst Blue Ribbon.",
  },
];

export const tapNotes = {
  flights: "Beer flights available. Choose any four of your favorites.",
  rotation:
    "The lineup turns over constantly, so ask whoever is behind the bar what just got tapped.",
};

/** From their old site, kept because the printed clipboard only carries the
    standing list: seasonal drinks exist beyond it. */
export const cocktailNotes =
  "Seasonal drinks rotate through the year, and our Bloody Mary has a following. Ask what is pouring.";

export type Wine = {
  name: string;
  producer: string;
  region: string;
  glass?: number;
  bottle: number;
  notes: string;
  organic?: boolean;
  vegan?: boolean;
};

export type WineSection = { id: string; title: string; wines: Wine[] };

export const wineList: WineSection[] = [
  {
    id: "spumante",
    title: "Spumante",
    wines: [
      {
        name: "Prosecco",
        producer: "Ca' Furlan 'Cuvee Beatrice'",
        region: "Italy",
        glass: 10,
        bottle: 39,
        notes: "White peach, lemon, melon, and pear",
      },
      {
        name: "Sparkling Peach",
        producer: "Bronconess",
        region: "Michigan",
        glass: 9,
        bottle: 35,
        notes: "Vibrant juicy peach and honey",
      },
      {
        name: "Raspberry Sparkling",
        producer: "Bronconess",
        region: "Michigan",
        glass: 9,
        bottle: 35,
        notes: "Rich juicy red raspberry, lively effervescence",
      },
      {
        name: "Sweet Red",
        producer: "Sangue di Giuda",
        region: "Italy",
        glass: 10,
        bottle: 39,
        /* The printed list gives Merlot the byte-identical note; that is the
           print itself repeating (Imperial Beverage template), not a paste
           error here — checked against both photo pages. */
        notes: "Fruit-forward wine with dark cherry, blackberry, and baking spice",
        organic: true,
      },
    ],
  },
  {
    id: "bianco",
    title: "Bianco e Rosato",
    wines: [
      {
        name: "Pinot Grigio",
        producer: "Rosati",
        region: "Italy",
        glass: 8,
        bottle: 31,
        notes: "Clean, crisp and refreshing, with notes of apple and pear",
        organic: true,
        vegan: true,
      },
      {
        name: "Pinot Gris",
        producer: "The Ned",
        region: "New Zealand",
        glass: 12,
        bottle: 47,
        notes: "Lush and bright with juicy white peach",
        vegan: true,
      },
      {
        name: "Sauvignon Blanc",
        producer: "Fernlands",
        region: "New Zealand",
        glass: 10,
        bottle: 39,
        notes: "Crisp kiwi, white peach and honeydew",
      },
      {
        name: "Unoaked Chardonnay",
        producer: "De Wetshof 'Limestone Hill'",
        region: "South Africa",
        glass: 12,
        bottle: 43,
        notes: "Refreshing, bright and crisp with playful acidity",
      },
      {
        name: "Chardonnay",
        producer: "Wente 'Morning Fog'",
        region: "California",
        glass: 10,
        bottle: 39,
        notes: "Medium body with subtle oak nuances of sweet cream and vanilla",
      },
      {
        name: "Chardonnay",
        producer: "Chalk Hill",
        region: "California",
        bottle: 43,
        notes: "Balanced acidity, minerality, and toasted oak notes",
      },
      {
        name: "Rosé",
        producer: "Sophie Bertin Vin de France",
        region: "France",
        glass: 11,
        bottle: 43,
        notes: "Soft and floral with a juicy strawberry finish",
        organic: true,
        vegan: true,
      },
      {
        name: "Moscato d'Asti",
        producer: "Ricossa",
        region: "Italy",
        glass: 9,
        bottle: 35,
        notes: "Floral and citrus notes with bright tropical fruit",
        organic: true,
      },
      {
        name: "Riesling",
        producer: "Dr. Hermann 'H'",
        region: "Germany",
        glass: 10,
        bottle: 39,
        notes: "Medium dry with balanced viscosity and acidity",
      },
    ],
  },
  {
    id: "rosso",
    title: "Rosso",
    wines: [
      {
        name: "Pinot Noir",
        producer: "Compton",
        region: "Oregon",
        glass: 11,
        bottle: 43,
        notes: "Silky texture with light red berries and cocoa",
        organic: true,
        vegan: true,
      },
      {
        name: "Pinot Noir",
        producer: "Fog Mountain",
        region: "California",
        glass: 9,
        bottle: 35,
        notes: "Bright, mouthwatering cherry and cranberry",
      },
      {
        name: "Chianti DOCG",
        producer: "Guiliano Rosati",
        region: "Italy",
        glass: 9,
        bottle: 35,
        notes: "Bright red fruit, light and easy-drinking",
        organic: true,
      },
      {
        name: "Merlot",
        producer: "Fog Mountain",
        region: "California",
        glass: 9,
        bottle: 35,
        notes: "Fruit-forward wine with dark cherry, blackberry, and baking spice",
      },
      {
        name: "Super Tuscan Red Blend",
        producer: "Monte Antico",
        region: "Italy",
        glass: 10,
        bottle: 39,
        notes: "Full-bodied with dark berries and gentle tannin finish",
        vegan: true,
      },
      {
        name: "Valpolicella Ripasso",
        producer: "Le Preare",
        region: "Italy",
        bottle: 55,
        notes: "Bold, balanced cherry and plum with hints of chocolate",
        organic: true,
      },
      {
        name: "Malbec",
        producer: "Domaine Bousquet",
        region: "Argentina",
        glass: 9,
        bottle: 35,
        notes: "Easy drinking with lively acid, cassis and blackberry",
        organic: true,
        vegan: true,
      },
      {
        name: "Cabernet Franc",
        producer: "Marland",
        region: "Michigan",
        bottle: 45,
        notes: "Prominent cherry and vegetal notes with a hint of pepper",
        organic: true,
      },
      {
        name: "Cabernet Sauvignon",
        producer: "Fog Mountain",
        region: "California",
        glass: 9,
        bottle: 35,
        notes: "Blackberry, ripe plum and delicate vanilla oak",
      },
      {
        name: "Cabernet Sauvignon",
        producer: "Tagaro 'Fuga'",
        region: "Italy",
        glass: 12,
        bottle: 47,
        notes: "Full-bodied, rich caramel, coffee, chocolate and tobacco",
        organic: true,
        vegan: true,
      },
      {
        name: "Zinfandel",
        producer: "7 Deadly Zins",
        region: "California",
        glass: 10,
        bottle: 39,
        notes: "Jammy, intense blackberry and plum",
      },
    ],
  },
];

export type Drink = { name: string; price: string; note?: string };

/**
 * The holiday cocktails, launched Saturday 6 December 2026, from the six
 * photographs the owners posted. The photos carry the names and nothing
 * else, so there are no prices or recipes here until the owners give them:
 * a price set on the drink in Scooplist shows up on the site by itself.
 * Each name's photograph is matched in holidayPhoto() below.
 */
export type HolidayDrink = { name: string; price?: string; note?: string };

export const holidayCocktails: HolidayDrink[] = [
  { name: "Santa's Sangria" },
  { name: "Merry Berry Mule" },
  { name: "Mistletoe Margarita" },
  { name: "The Polar-Espresso Martini" },
  { name: "Eggnog Martini" },
  { name: "Peppermint White Russian" },
];

/**
 * A holiday drink's photograph, by name, so a drink renamed or added in
 * Scooplist still finds its picture when the words match, and simply has
 * none when they do not. Case, punctuation and a leading "The" are ignored.
 */
const HOLIDAY_PHOTOS: Record<string, PhotoKey> = {
  santassangria: "santasSangria",
  merryberrymule: "merryBerryMule",
  mistletoemargarita: "mistletoeMargarita",
  polarespressomartini: "polarEspressoMartini",
  eggnogmartini: "eggnogMartini",
  peppermintwhiterussian: "peppermintWhiteRussian",
};

export function holidayPhoto(name: string): PhotoKey | null {
  const key = name
    .toLowerCase()
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]/g, "");
  return HOLIDAY_PHOTOS[key] ?? null;
}

export type DrinkSection = { id: string; title: string; blurb?: string; items: Drink[] };

export const cocktails: DrinkSection[] = [
  {
    id: "mules",
    title: "Moscow Mules",
    blurb: "Served in the copper mug, in every flavor we could think of.",
    items: [
      { name: "Classic Moscow Mule", price: "$12" },
      { name: "Strawberry Moscow Mule", price: "$12" },
      { name: "Blueberry Moscow Mule", price: "$12" },
      { name: "Mango Moscow Mule", price: "$12" },
      { name: "Peach Moscow Mule", price: "$12" },
      { name: "Limoncello Moscow Mule", price: "$12" },
      { name: "Cranberry Moscow Mule", price: "$12" },
      { name: "Gin Moscow Mule", price: "$12" },
      { name: "Mexican Moscow Mule", price: "$12" },
    ],
  },
  {
    id: "martinis",
    title: "Martinis",
    items: [
      { name: "Lemon Drop Martini", price: "$11" },
      { name: "Raspberry Lemon Drop Martini", price: "$11.50" },
      { name: "Dirty Martini", price: "$11", note: "Made with vodka or gin" },
      { name: "Espresso Martini", price: "$12" },
      { name: "Chocolate Martini", price: "$12" },
    ],
  },
  {
    id: "whiskey",
    title: "Whiskey and Bourbon",
    items: [
      { name: "Galliano Old Fashioned", price: "$12" },
      { name: "George Sr. Perfect Manhattan", price: "$12" },
      { name: "Apple Bomb", price: "$9.50" },
    ],
  },
  {
    id: "fun",
    title: "For Fun",
    items: [
      { name: "Cascarelli's Italian Margarita", price: "$10" },
      { name: "Cascarelli's Classic Margarita", price: "$10", note: "Make it spicy" },
      { name: "Cascarelli's Pink Drink", price: "$12" },
      { name: "Pixi Stick", price: "$9.75" },
      { name: "Pina Colada", price: "$10" },
      { name: "Strawberry Daiquiri", price: "$10" },
      { name: "Miami Vice", price: "$11" },
      { name: "Italian Sunset", price: "$12" },
      { name: "Tequila Sunrise", price: "$9" },
      { name: "Top Shelf Long Island", price: "$15" },
      { name: "Dirty Shirley", price: "$10" },
      { name: "Cosmopolitan", price: "$11" },
      { name: "White Russian", price: "$9" },
      { name: "Blue Hawaiian", price: "$10" },
    ],
  },
];

export const zeroProof: DrinkSection[] = [
  {
    id: "mocktails",
    title: "Mocktails",
    items: [
      { name: "Virgin Moscow Mule", price: "$8", note: "Choose your flavor" },
      { name: "Sunrise Mocktail", price: "$8", note: "Pineapple juice, grenadine, lemon lime soda" },
      {
        name: "Raspberry / Strawberry Fizz",
        price: "$8",
        note: "Lime juice, soda water, raspberry or strawberry syrup",
      },
    ],
  },
  {
    id: "na",
    title: "Non-Alcoholic Beverages",
    items: [
      { name: "Pepsi Products", price: "$3.25" },
      { name: "Craft Brewed Root Beer", price: "$4.50" },
      { name: "Strawberry / Raspberry Lemonade", price: "$3.75" },
      { name: "San Pellegrino Mineral Water", price: "$6.25" },
      { name: "Raspberry Iced Tea", price: "$3.50" },
      { name: "Fresh Brewed Iced Tea / Tazo Hot Tea", price: "$3.75" },
      { name: "Fresh Ground Coffee", price: "$4" },
      { name: "Labatt's N/A", price: "$5" },
      { name: "Blue Moon N/A", price: "$5" },
      { name: "Apple Juice", price: "$3.25" },
      { name: "Milk or Chocolate Milk", price: "$3.95" },
    ],
  },
];
