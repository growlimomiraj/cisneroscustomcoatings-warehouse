/**
 * EVERY placeholder for the garage-epoxy landing page lives here.
 * Replace each "{{...}}" value with the client's real fact. Anything still in {{ }} shows on the page
 * as-is, so it is easy to spot before launch.
 *
 * HARD RULES: never put a city name in this file (use serviceArea only). Never invent reviews,
 * ratings, review counts, years, warranties or stats — use the client's real ones.
 */

export type ImageAsset = { src: string; width: number; height: number; alt: string } | null;

/** Helper for photos in /public/images (pre-optimize: each < 150 KB, hero < 200 KB). */
export const photo = (file: string, width: number, height: number, alt: string): ImageAsset => ({
  src: `/images/${file}`,
  width,
  height,
  alt,
});

/**
 * Mount path when the app runs under a path of the main domain (Webflow Cloud), e.g. "/garage-epoxy".
 * Set NEXT_PUBLIC_BASE_PATH in the Webflow Cloud environment to the mount path. Empty locally and on Vercel.
 * Next.js prefixes <Link>, next/image and redirect() by itself; plain <a href>, <form action> and fetch() need this.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const site = {
  // ---------- Business ----------
  // Facts below come from the client's own website (cisneroscustomcoatings.com).
  businessName: "Cisneros Decorative Concrete", // matches the site's footer
  serviceArea: "Kern, Tulare & Kings Counties", // counties from the site's "Service Area" list — never a single city
  phoneDisplay: "(661) 390-0034", // main number on the site (garage pages also show (661) 516-7199 — likely a tracking line)
  phoneHref: "tel:+16613900034",
  phoneE164: "+1-661-390-0034",
  cslbNumber: "1027106", // confirm still current
  leadEmailDisplay: "contact@cisnerosdecorativeconcrete.com", // shown on the Privacy page; the inbox that RECEIVES leads goes in env LEAD_EMAIL

  // ---------- Facts ----------
  installTime: "1 day", // site: "1-day garage flooring" (polyaspartic)
  cureTime: "24 hours", // site FAQ: polyaspartic "turn around time is just 24 hours"
  warranty: "10-year", // site: polyaspartic garage floor "guaranteed to last at least 10 years"
  years: "15+", // site: "15+ years experience"
  googleRating: "4.9",
  reviewCount: "278",
  googleReviewsUrl: "https://maps.app.goo.gl/i49VZU9kyQJDNoTb6",

  // ---------- Look ----------
  /** {{BRAND_ACCENT}} — buttons only. Button text is #111827 so it passes WCAG AA on this orange. */
  brandAccent: "#D97706",

  // ---------- Tracking / deploy ----------
  gtmId: "", // {{GTM_ID}} e.g. "GTM-XXXXXXX" — GTM loads only when set
  siteUrl: "https://www.cisneroscustomcoatings.com", // production domain (used for canonical + schema)
  route: basePath, // the page is the app root; the mount path supplies "/garage-epoxy"
  /** Paid-traffic page: keep true (noindex). */
  noindex: true,
  privacyLastUpdated: "December 10, 2026",

  // ---------- Images (null = grey "Photo needed" box) ----------
  logo: photo("logo.jpg", 800, 173, "Cisneros Decorative Concrete"),
  images: {
    // Photos below are the client's own project photos, taken from their current website.
    hero: photo("garage-hero.jpg", 1200, 900, "Finished blue-gray flake epoxy floor in a garage with gray walls and white cabinets"),
    beforeAfter: [
      { before: photo("garage-before-1.jpg", 800, 600, "Bare stained concrete floor in a large garage with white cabinets before epoxy coating"), after: photo("garage-after-1.jpg", 800, 600, "Cookies and Cream flake epoxy floor in a large garage with white cabinets"), caption: "Cookies & Cream flake finish" },
      { before: photo("garage-before-2.jpg", 800, 600, "Worn bare concrete garage floor with oil stains before epoxy coating"), after: photo("garage-after-2.jpg", 800, 600, "Light flake epoxy garage floor with a high-gloss finish"), caption: "Hunter flake finish" },
      { before: photo("garage-before-3.jpg", 800, 600, "Unfinished raw concrete garage slab before epoxy coating"), after: photo("garage-after-3.jpg", 800, 600, "Nightfall gray flake epoxy floor in a new garage"), caption: "Nightfall flake finish" },
    ],
    finishes: {
      flake: photo("finish-flake.jpg", 900, 675, "Close view of a Domino flake epoxy garage floor"),
      metallic: photo("finish-metallic.jpg", 675, 900, "White and black pearl metallic epoxy floor with a marble look"),
      solid: photo("finish-solid.jpg", 900, 675, "Medium gray solid-color epoxy garage floor"),
    },
  },

  // ---------- Copy ----------
  hero: {
    h1: "Epoxy Garage Floor Bakersfield, Finished Like a Showroom",
    sub: "Chip-resistant, hot-tire-resistant, easy to clean.", // + " Installed in {installTime}."
  },

  garageSizes: ["1-car", "2-car", "3-car+"] as const,

  whyLast: [
    { icon: "tire", text: "Resists hot-tire pickup, chips, oil and chemical stains" },
    { icon: "sun", text: "UV-stable topcoat that won't yellow" }, // site: "UV resistant to discoloration and yellowing"
    { icon: "drop", text: "Wipes clean with a mop and hose" },
    { icon: "grind", text: "Diamond-ground prep, not a DIY roll-on kit" },
  ] as const,

  finishes: [
    { key: "flake", name: "Flake", line: "Textured and slip-resistant. Hides dust and dirt." }, // "most popular" removed: not stated on the client's site
    { key: "metallic", name: "Metallic", line: "Glossy, one-of-a-kind swirl look." },
    { key: "solid", name: "Solid Color", line: "Clean, simple, one even color." },
  ] as const,

  reviews: [
    {
      name: "Ton Dar",
      area: "Google Review · 4 weeks ago",
      quote: "We absolutely love how our garage floor turned out! It looks beautiful, and it completely transformed the space. The team was wonderful to work with and genuinely cared about making sure we were happy.",
    },
    {
      name: "Marc Obenshain",
      area: "Google Review · 2 months ago",
      quote: "The Cisneros crew did an awesome job on my garage floor! The floor is beautiful and the price was very competitive. They showed up on time and left the site perfectly clean when they were done.",
    },
    {
      name: "Marcus Escobedo",
      area: "Google Review · 8 months ago",
      quote: "The job was done in a day and my garage floors came out better than I expected. Everybody was professional and what you would ask for in a contractor doing anything to your house.",
    },
    {
      name: "Brad Rice",
      area: "Google Review · 6 months ago",
      quote: "Luis Cisneros was professional from the start, came out quickly, gave me a very fair quote, and thoroughly explained the entire process. The finished epoxy coating looks fantastic.",
    },
    {
      name: "Tiffany Thorpe",
      area: "Google Review · 1 year ago",
      quote: "We just bought our first home and wanted our garage floors done — they did an excellent job! Our floors are absolutely beautiful. I wouldn't have picked anyone else!",
    },
    {
      name: "Jordan Boyer",
      area: "Google Review · 2 years ago",
      quote: "They transformed my dull, cracked garage floor into a stunning, durable masterpiece. The team was courteous, efficient, and left the work area clean. Exceeded my expectations!",
    },
  ],

  finalCta: "Ready for a garage floor you're proud of?",
};

export const faqs = [
  { q: "How long does installation take?", a: `Most garages take ${site.installTime} with our polyaspartic system.` },
  { q: "How long before I can drive on it?", a: `About ${site.cureTime}. We'll confirm the time for your floor.` },
  { q: "Will it peel or lift?", a: "Not with proper prep. We diamond-grind the slab so the coating bonds into the concrete." },
  { q: "How much does it cost?", a: "It depends on garage size and slab condition. We give you a free on-site quote." },
  { q: "Do you fix cracks first?", a: "Yes. After grinding, we fill holes and cracks with a resin paste before coating." }, // from the site's process
  { q: "Is there a warranty?", a: `Yes. Our polyaspartic garage floors are guaranteed to last at least 10 years.` },
];

export const metaTitle = `Garage Floor Epoxy Coating | ${site.businessName}`;
export const metaDescription = `Chip- and stain-resistant epoxy garage floors installed across ${site.serviceArea}. Licensed & insured. Get a free on-site quote.`;
