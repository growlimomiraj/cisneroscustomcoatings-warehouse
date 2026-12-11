import Image from "next/image";
import { site, faqs } from "@/site.config";
import QuoteForm from "./QuoteForm";
import { CallLink, CheckIcon, Photo, btnSecondary } from "./ui";

const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-2xl font-bold leading-tight text-ink md:text-3xl";

/* ---------- 2. Hero ---------- */
function GoogleGIcon({ className = "h-5 w-5 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function StarIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957z" />
    </svg>
  );
}

export function Hero() {
  const img = site.images.hero;
  const hasReviewsUrl = site.googleReviewsUrl.startsWith("http");
  const ratingBadgeContent = (
    <>
      <GoogleGIcon />
      <span className="text-base font-extrabold text-ink-strong">{site.googleRating}</span>
      <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label={`${site.googleRating} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} />
        ))}
      </span>
      <span className="text-sm text-muted">
        {site.reviewCount ? `${site.reviewCount} Google reviews` : "Google rating"}
      </span>
    </>
  );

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
        <div className="space-y-6 lg:col-start-1 lg:row-start-2">
          <ul className="space-y-2 text-white">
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

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <CallLink
                location="hero"
                label="Call Now"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#b45309] px-6 text-base font-bold text-white"
              />
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/80 bg-black/40 px-6 text-base font-bold text-white"
              >
                Get Quote
              </a>
            </div>

            <div>
              {hasReviewsUrl ? (
                <a
                  href={site.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink"
                >
                  {ratingBadgeContent}
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink">
                  {ratingBadgeContent}
                </div>
              )}
            </div>
          </div>
        </div>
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

/* ---------- 3b. Reviews marquee ---------- */
export function ReviewsMarquee() {
  const items = [...site.reviews, ...site.reviews];
  return (
    <section aria-label="Customer reviews" className="overflow-hidden border-b border-line bg-soft py-5">
      <div className="reviews-marquee-track flex w-max gap-4 px-2">
        {items.map((r, i) => (
          <figure
            key={i}
            aria-hidden={i >= site.reviews.length ? "true" : undefined}
            className="w-[320px] shrink-0 rounded-lg border border-line bg-white p-4 sm:w-[360px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} />
                ))}
              </span>
              <GoogleGIcon className="h-4 w-4 shrink-0" />
            </div>
            <blockquote className="mt-2 line-clamp-3 text-sm text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-2.5 text-xs">
              <span className="font-bold text-ink-strong">{r.name}</span>{" "}
              <span className="text-muted">· {r.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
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
        {site.reviews.slice(3, 6).map((r, i) => (
          <figure key={i} className="rounded-md border border-line bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} />
                ))}
              </span>
              <GoogleGIcon className="h-4 w-4 shrink-0" />
            </div>
            <blockquote className="mt-3 text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm">
              <span className="font-bold text-ink-strong">{r.name}</span>{" "}
              <span className="text-muted">· {r.area}</span>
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
