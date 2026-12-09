import Image from "next/image";
import { site, faqs } from "@/site.config";
import QuoteForm from "./QuoteForm";
import { CallLink, CheckIcon, Photo, btnSecondary } from "./ui";

const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-2xl font-bold leading-tight text-ink md:text-3xl";

/* ---------- 2. Hero ---------- */
export function Hero() {
  const img = site.images.hero;
  return (
    <section className="relative border-t border-white/10 bg-[#232323]">
      {img ? (
        <>
          <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} className="object-cover" />
          {/* Solid tint (not a gradient) so white text stays readable on any photo */}
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        </>
      ) : null}
      <div className={`${wrap} relative grid gap-6 py-8 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12`}>
        <div className="text-white lg:col-start-1 lg:row-start-1">
          <h1 className="text-[2rem] font-extrabold leading-[1.15] md:text-5xl">{site.hero.h1}</h1>
          <p className="mt-3 text-lg text-white/90">
            {site.hero.sub} Installed in {site.installTime}.
          </p>
        </div>
        <div id="quote" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <QuoteForm />
        </div>
        <ul className="space-y-2 text-white lg:col-start-1 lg:row-start-2">
          {[
            "Free on-site quote",
            `Licensed & insured (CSLB #${site.cslbNumber})`,
            `Serving ${site.serviceArea}`,
          ].map((b) => (
            <li key={b} className="flex items-center gap-2 font-semibold">
              <CheckIcon className="h-5 w-5 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Trust strip ---------- */
export function TrustStrip() {
  const items = [
    { big: `★ ${site.googleRating}`, small: site.reviewCount ? `Google (${site.reviewCount} reviews)` : "Google rating" },
    { big: "Licensed", small: "& Insured" },
    { big: site.years, small: "Years of experience" },
    { big: site.warranty, small: "Warranty" },
  ];
  return (
    <section aria-label="Why homeowners trust us" className="border-b border-line">
      <ul className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
        {items.map((t, i) => (
          <li key={i} className={`px-2 py-5 text-center ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
            <span className="block break-words text-lg font-extrabold text-ink">{t.big}</span>
            <span className="text-sm text-muted">{t.small}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 4. Before & after ---------- */
export function BeforeAfter() {
  return (
    <section className={`${wrap} py-12 md:py-16`}>
      <h2 className={h2}>See the Difference</h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-3 lg:gap-6">
        {site.images.beforeAfter.map((p, i) => (
          <figure key={i}>
            <div className="grid grid-cols-2 gap-2">
              {(["before", "after"] as const).map((k) => (
                <div key={k}>
                  <p className="mb-1 text-sm font-bold uppercase tracking-wide text-ink">{k === "before" ? "Before" : "After"}</p>
                  <Photo img={p[k]} placeholder={`${k === "before" ? "Before" : "After"} ${i + 1}`} sizes="(min-width: 1024px) 180px, 50vw" aspect="aspect-square" />
                </div>
              ))}
            </div>
            <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- 5. Why our floors last ---------- */
const icons: Record<string, React.ReactNode> = {
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  grind: <><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" /></>,
};

export function WhyLast() {
  return (
    <section className="border-y border-line bg-soft">
      <div className={`${wrap} py-12 md:py-16`}>
        <h2 className={h2}>Why Our Floors Last</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {site.whyLast.map((w) => (
            <li key={w.text} className="flex items-start gap-3 rounded-md border border-line bg-white p-4 font-semibold">
              <svg className="mt-0.5 h-6 w-6 shrink-0 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                {icons[w.icon]}
              </svg>
              <span>{w.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 6. Finish options ---------- */
export function Finishes() {
  return (
    <section className={`${wrap} py-12 md:py-16`}>
      <h2 className={h2}>Pick Your Finish</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {site.finishes.map((f) => (
          <article key={f.key} className="rounded-md border border-line p-3">
            <Photo img={site.images.finishes[f.key]} placeholder={`${f.name} finish`} sizes="(min-width: 640px) 320px, 100vw" />
            <h3 className="mt-3 text-lg font-bold">{f.name}</h3>
            <p className="text-muted">{f.line}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 7. How it works ---------- */
export function HowItWorks() {
  const steps = [
    { t: "Free quote", d: "We measure and check your slab." },
    { t: "Prep & install", d: "Grind, repair, coat." },
    { t: `Park on it in ${site.cureTime}`, d: "Your new floor is ready to use." },
  ];
  return (
    <section className="border-y border-line bg-soft">
      <div className={`${wrap} py-12 md:py-16`}>
        <h2 className={h2}>How It Works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4 rounded-md border border-line bg-white p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink text-lg font-extrabold" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.t}
                </h3>
                <p className="text-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 8. Testimonials ---------- */
export function Reviews() {
  const hasUrl = site.googleReviewsUrl.startsWith("http");
  return (
    <section className={`${wrap} py-12 md:py-16`}>
      <h2 className={h2}>What Homeowners Say</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {site.reviews.map((r, i) => (
          <figure key={i} className="rounded-md border border-line p-5">
            <p className="text-lg tracking-widest text-ink" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className="mt-2 text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm">
              <span className="font-bold">{r.name}</span> <span className="text-muted">· {r.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6">
        {hasUrl ? (
          <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline">
            Read our Google reviews →
          </a>
        ) : (
          <span className="font-bold text-ink">Read our Google reviews → {site.googleReviewsUrl}</span>
        )}
      </p>
    </section>
  );
}

/* ---------- 9. Final CTA band ---------- */
export function FinalCta() {
  return (
    <section className="border-y border-line bg-soft">
      <div className={`${wrap} flex flex-col items-center gap-5 py-12 text-center md:py-14`}>
        <h2 className={h2}>{site.finalCta}</h2>
        <div className="grid w-full max-w-md grid-cols-2 gap-3">
          <CallLink location="final_cta" label="Call Now" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-3 text-base font-bold text-ink-strong" />
          <a href="#quote" className={`${btnSecondary} w-full px-3`}>Get Free Quote</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. FAQ ---------- */
export function Faq() {
  return (
    <section className={`${wrap} max-w-3xl py-12 md:py-16`}>
      <h2 className={h2}>Questions</h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary className="flex min-h-12 items-center justify-between gap-4 py-3 font-bold">
              {f.q}
              <span aria-hidden="true" className="faq-sign text-2xl leading-none">+</span>
            </summary>
            <p className="pb-4 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- 11. Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} space-y-1 py-8 text-sm text-muted`}>
        <p className="font-bold text-ink">{site.businessName}</p>
        <p>CSLB #{site.cslbNumber} · Serving {site.serviceArea}</p>
        <p>
          <a href={site.phoneHref} data-location="footer" className="font-semibold text-ink underline">{site.phoneDisplay}</a>
        </p>
        <p>
          © {new Date().getFullYear()} {site.businessName} · <a href="/privacy" className="underline">Privacy Policy</a>
        </p>
      </div>
    </footer>
  );
}
