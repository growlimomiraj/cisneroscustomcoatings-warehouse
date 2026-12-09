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

export const site = {
  // ---------- Business ----------
  businessName: "Cisneros Decorative Concrete", // brief said "Cisneros Decorative Epoxy" — confirm with client
  serviceArea: "{{SERVICE_AREA}}", // e.g. "Kern County & surrounding areas" — never a single city
  phoneDisplay: "(661) 390-0034", // {{PHONE}} — from the client's website
  phoneHref: "tel:+16613900034",
  phoneE164: "+1-661-390-0034",
  cslbNumber: "1027106", // {{CSLB_NUMBER}} — from the client's website; confirm still current
  leadEmailDisplay: "{{LEAD_EMAIL}}", // shown on the Privacy page for deletion requests; real inbox goes in env LEAD_EMAIL

  // ---------- Facts (placeholders only — fill with real values) ----------
  installTime: "{{INSTALL_TIME}}", // [confirm] e.g. "1–2 days"
  cureTime: "{{CURE_TIME}}", // [confirm] e.g. "24–72 hours"
  warranty: "{{WARRANTY}}", // [confirm]
  years: "{{YEARS}}",
  googleRating: "{{GOOGLE_RATING}}",
  reviewCount: "{{REVIEW_COUNT}}",
  googleReviewsUrl: "{{GOOGLE_REVIEWS_URL}}", // full https:// link to the Google reviews

  // ---------- Look ----------
  /** {{BRAND_ACCENT}} — buttons only. Button text is #111827 so it passes WCAG AA on this orange. */
  brandAccent: "#D97706",

  // ---------- Tracking / deploy ----------
  gtmId: "", // {{GTM_ID}} e.g. "GTM-XXXXXXX" — GTM loads only when set
  siteUrl: "https://www.example.com", // production domain (used for canonical + schema)
  route: "/garage-epoxy",
  /** Paid-traffic page: keep true (noindex). */
  noindex: true,
  privacyLastUpdated: "{{PRIVACY_UPDATED}}", // e.g. "January 5, 2027"

  // ---------- Images (null = grey "Photo needed" box) ----------
  logo: photo("logo.jpg", 800, 173, "Cisneros Decorative Concrete"),
  images: {
    hero: null as ImageAsset, // {{HERO_IMAGE}} finished flake-epoxy garage floor, ~1600×1000, < 200 KB
    beforeAfter: [
      { before: null as ImageAsset, after: null as ImageAsset, caption: "{{BA_1_CAPTION}}" }, // {{BA_1_BEFORE}} / {{BA_1_AFTER}}
      { before: null as ImageAsset, after: null as ImageAsset, caption: "{{BA_2_CAPTION}}" }, // {{BA_2_BEFORE}} / {{BA_2_AFTER}}
      { before: null as ImageAsset, after: null as ImageAsset, caption: "{{BA_3_CAPTION}}" }, // {{BA_3_BEFORE}} / {{BA_3_AFTER}}
    ],
    finishes: {
      flake: null as ImageAsset, // {{FINISH_FLAKE}}
      metallic: null as ImageAsset, // {{FINISH_METALLIC}}
      solid: null as ImageAsset, // {{FINISH_SOLID}}
    },
  },

  // ---------- Copy ----------
  hero: {
    h1: "Your Garage Floor, Finished Like a Showroom",
    sub: "Chip-resistant, hot-tire-resistant, easy to clean.", // + " Installed in {installTime}." [confirm]
  },

  garageSizes: ["1-car", "2-car", "3-car+"] as const,

  whyLast: [
    { icon: "tire", text: "Resists hot-tire pickup, chips, oil and chemical stains" },
    { icon: "sun", text: "UV-stable topcoat that won't yellow" }, // [confirm]
    { icon: "drop", text: "Wipes clean with a mop and hose" },
    { icon: "grind", text: "Diamond-ground prep, not a DIY roll-on kit" },
  ] as const,

  finishes: [
    { key: "flake", name: "Flake", line: "Textured, hides dirt, our most popular." }, // [confirm "most popular"]
    { key: "metallic", name: "Metallic", line: "Glossy, one-of-a-kind swirl look." },
    { key: "solid", name: "Solid Color", line: "Clean, simple, one even color." },
  ] as const,

  reviews: [
    { name: "REPLACE WITH REAL GOOGLE REVIEW", area: "{{AREA}}", quote: "REPLACE WITH REAL GOOGLE REVIEW — 2–3 line quote from the client's Google reviews." },
    { name: "REPLACE WITH REAL GOOGLE REVIEW", area: "{{AREA}}", quote: "REPLACE WITH REAL GOOGLE REVIEW — 2–3 line quote from the client's Google reviews." },
    { name: "REPLACE WITH REAL GOOGLE REVIEW", area: "{{AREA}}", quote: "REPLACE WITH REAL GOOGLE REVIEW — 2–3 line quote from the client's Google reviews." },
  ],

  finalCta: "Ready for a garage floor you're proud of?",
};

export const faqs = [
  { q: "How long does installation take?", a: `Most garages take ${site.installTime}.` }, // [confirm]
  { q: "How long before I can drive on it?", a: `About ${site.cureTime}. We'll confirm the time for your floor.` }, // [confirm]
  { q: "Will it peel or lift?", a: "Not with proper prep. We diamond-grind the slab so the coating bonds into the concrete." },
  { q: "How much does it cost?", a: "It depends on garage size and slab condition. We give you a free on-site quote." },
  { q: "Do you fix cracks first?", a: "Yes. Cracks and pits are repaired before coating." }, // [confirm]
  { q: "Is there a warranty?", a: `Yes: ${site.warranty}.` }, // [confirm]
];

export const metaTitle = `Garage Floor Epoxy Coating | ${site.businessName}`;
export const metaDescription = `Chip- and stain-resistant epoxy garage floors installed across ${site.serviceArea}. Licensed & insured. Get a free on-site quote.`;
