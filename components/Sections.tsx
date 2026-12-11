import type { CSSProperties } from "react";
import Image from "next/image";
import { site, faqs } from "@/site.config";
import QuoteForm from "./QuoteForm";
import { CallLink, CheckIcon, Photo, btnPrimary } from "./ui";

const wrap = "mx-auto max-w-6xl px-4";
const eyebrow = "text-[13px] font-semibold uppercase tracking-[0.08em] text-signal";
const revealDelay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/* ---------- Icons ---------- */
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

/* ---------- 2. Hero ---------- */
export function Hero() {
  const img = site.images.hero;
  const hasReviewsUrl = site.googleReviewsUrl.startsWith("http");
  const ratingBadgeContent = (
    <>
      <GoogleGIcon />
      <span className="text-base font-bold text-ink">{site.googleRating}</span>
      <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label={`${site.googleRating} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} />
        ))}
      </span>
      <span className="text-sm font-medium text-muted">
        {site.reviewCount ? `${site.reviewCount} Google reviews` : "Google rating"}
      </span>
    </>
  );

  return (
    <section className="relative overflow-hidden bg-[#0e1a2b]">
      {img ? (
        <>
          <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={75} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e1a2b]/92 via-[#0e1a2b]/78 to-[#0e1a2b]/52" aria-hidden="true" />
        </>
      ) : null}
      <div className={`${wrap} relative grid gap-10 py-12 md:py-20 lg:grid-cols-[1.12fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-14`}>
        <div className="text-paper lg:col-start-1 lg:row-start-1">
          <div className="animate-hero inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3.5 py-1.5 text-[13px] font-medium tracking-[0.04em] text-paper/95">
            <span className="h-2 w-2 rounded-full bg-[#f0a46d]" aria-hidden="true" />
            {site.installTime} Polyaspartic Installation · CSLB #{site.cslbNumber}
          </div>
          <h1 className="animate-hero-delay-1 text-display mt-5 text-paper">
            {site.hero.h1}
          </h1>
          <p className="animate-hero-delay-2 mt-5 max-w-xl text-lg leading-[1.55] text-[#d5dce6] md:text-xl">
            {site.hero.sub} Installed in {site.installTime}.
          </p>
        </div>

        <div id="quote" className="animate-hero-delay-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <QuoteForm />
        </div>

        <div className="animate-hero-delay-3 space-y-7 lg:col-start-1 lg:row-start-2">
          <ul className="space-y-3 text-paper/95">
            {[
              "Free on-site quote",
              `Licensed & insured (CSLB #${site.cslbNumber})`,
              `Serving ${site.serviceArea}`,
            ].map((b) => (
              <li key={b} className="flex items-center gap-3 text-[15px] font-medium">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0a46d]/20 text-[#f0a46d]">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <CallLink
                location="hero"
                label="Call Now"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-signal px-6 text-[15px] font-semibold text-white shadow-[inset_0_-1px_0_rgb(0_0_0/0.15)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#964008] hover:shadow-lg active:translate-y-0"
              />
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-paper/50 bg-[#0e1a2b]/55 px-6 text-[15px] font-semibold text-paper transition duration-200 hover:-translate-y-0.5 hover:border-paper hover:bg-paper/10 active:translate-y-0"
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
                  className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-ink shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {ratingBadgeContent}
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-ink shadow-md">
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

/* ---------- 3. Trust strip (Deep Ink Stat Bar) ---------- */
function StatIcon({ kind }: { kind: "star" | "shield" | "award" | "warranty" }) {
  const cls = "h-5 w-5";
  if (kind === "star") return <StarIcon className={cls} />;
  if (kind === "shield") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (kind === "award") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 2 4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5l-8-3z" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}

export function TrustStrip() {
  const items = [
    { icon: "star" as const, big: `${site.googleRating} / 5`, small: site.reviewCount ? `${site.reviewCount} Google Reviews` : "Google Rating" },
    { icon: "shield" as const, big: "Licensed", small: `& Insured · #${site.cslbNumber}` },
    { icon: "award" as const, big: `${site.years} Years`, small: "Local Experience" },
    { icon: "warranty" as const, big: site.warranty, small: "Guaranteed Warranty" },
  ];

  return (
    <section aria-label="Why homeowners trust us" className="relative border-y border-white/10 bg-[#0e1a2b] text-paper">
      <ul className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
        {items.map((t, i) => (
          <li
            key={i}
            data-reveal=""
            style={revealDelay(i * 70)}
            className={`group flex flex-col items-center justify-center gap-3 px-3 py-6 text-center transition-colors duration-200 hover:bg-white/[0.03] sm:flex-row sm:text-left ${
              i % 2 ? "border-l border-white/10" : ""
            } ${i > 1 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0a46d]/15 text-[#f0a46d] ring-1 ring-[#f0a46d]/30 transition-transform duration-200 group-hover:scale-105">
              <StatIcon kind={t.icon} />
            </span>
            <div className="min-w-0">
              <span className="block break-words font-display text-xl font-semibold tracking-tight text-paper md:text-2xl">
                {t.big}
              </span>
              <span className="block text-xs font-medium text-[#b8c2cf] sm:text-sm">
                {t.small}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 3b. Reviews marquee (Warm Parchment Band) ---------- */
export function ReviewsMarquee() {
  const items = [...site.reviews, ...site.reviews];
  return (
    <section aria-label="Customer reviews" className="reviews-marquee-mask overflow-hidden border-b border-line bg-sunken py-6">
      <div className="reviews-marquee-track flex w-max gap-4 px-2">
        {items.map((r, i) => (
          <figure
            key={i}
            aria-hidden={i >= site.reviews.length ? "true" : undefined}
            className="hover-editorial w-[320px] shrink-0 rounded-2xl border border-line bg-surface p-5 sm:w-[360px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} />
                ))}
              </span>
              <GoogleGIcon className="h-4 w-4 shrink-0" />
            </div>
            <blockquote className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-xs">
              <span className="font-semibold text-ink">{r.name}</span>{" "}
              <span className="text-muted">· {r.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- 4. Before & after (Warm Paper Band) ---------- */
export function BeforeAfter() {
  return (
    <section id="before-after" className="bg-paper py-16 md:py-24">
      <div className={wrap}>
        <div data-reveal="">
          <p className={eyebrow}>Real Transformations</p>
          <h2 className="text-h2 mt-2 text-ink">See the Difference</h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            From stained, dusty concrete to a bright, showroom-grade floor in {site.installTime}.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {site.images.beforeAfter.map((p, i) => (
            <figure
              key={i}
              data-reveal=""
              style={revealDelay(i * 100)}
              className="hover-editorial rounded-2xl border border-line bg-surface p-4"
            >
              <div className="grid grid-cols-2 gap-2.5">
                {(["before", "after"] as const).map((k) => (
                  <div key={k} className="group relative">
                    <Photo img={p[k]} placeholder={`${k === "before" ? "Before" : "After"} ${i + 1}`} sizes="(min-width: 1024px) 180px, 50vw" aspect="aspect-square" />
                    <span
                      className={`pointer-events-none absolute left-2 top-2 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                        k === "before" ? "bg-[#0e1a2b]/85 text-paper" : "bg-signal text-white"
                      }`}
                    >
                      {k === "before" ? "Before" : "After"}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3.5 text-sm font-medium text-ink">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Why our floors last (Warm Parchment Band) ---------- */
const icons: Record<string, React.ReactNode> = {
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  grind: <><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" /></>,
};

export function WhyLast() {
  return (
    <section className="border-y border-line bg-sunken py-16 md:py-24">
      <div className={wrap}>
        <div data-reveal="">
          <p className={eyebrow}>Industrial-Grade Prep</p>
          <h2 className="text-h2 mt-2 text-ink">Why Our Floors Last</h2>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {site.whyLast.map((w, i) => (
            <li
              key={w.text}
              data-reveal=""
              style={revealDelay(i * 80)}
              className="hover-editorial flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 font-medium text-ink"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sunken text-signal">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  {icons[w.icon]}
                </svg>
              </span>
              <span className="text-base">{w.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 6. Finish options (Warm Paper Band) ---------- */
export function Finishes() {
  return (
    <section id="finishes" className="bg-paper py-16 md:py-24">
      <div className={wrap}>
        <div data-reveal="">
          <p className={eyebrow}>Custom Style</p>
          <h2 className="text-h2 mt-2 text-ink">Pick Your Finish</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {site.finishes.map((f, i) => (
            <article
              key={f.key}
              data-reveal=""
              style={revealDelay(i * 100)}
              className="hover-editorial group rounded-2xl border border-line bg-surface p-4"
            >
              <Photo img={site.images.finishes[f.key]} placeholder={`${f.name} finish`} sizes="(min-width: 640px) 320px, 100vw" />
              <h3 className="text-h3 mt-4 text-ink">{f.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. How it works (Warm Parchment Band) ---------- */
export function HowItWorks() {
  const steps = [
    { t: "Free quote", d: "We measure and check your slab." },
    { t: "Prep & install", d: "Diamond-grind, repair cracks, and coat." },
    { t: `Park on it in ${site.cureTime}`, d: "Your new floor is cured and ready to use." },
  ];
  return (
    <section className="border-y border-line bg-sunken py-16 md:py-24">
      <div className={wrap}>
        <div data-reveal="">
          <p className={eyebrow}>Simple Process</p>
          <h2 className="text-h2 mt-2 text-ink">How It Works</h2>
        </div>
        <ol className="relative mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={i}
              data-reveal=""
              style={revealDelay(i * 100)}
              className="hover-editorial flex gap-4 rounded-2xl border border-line bg-surface p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-semibold text-paper" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-h3 text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.t}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 8. Testimonials (Warm Paper Band) ---------- */
export function Reviews() {
  const hasUrl = site.googleReviewsUrl.startsWith("http");
  return (
    <section id="reviews" className="bg-paper py-16 md:py-24">
      <div className={wrap}>
        <div data-reveal="">
          <p className={eyebrow}>Verified 5-Star Feedback</p>
          <h2 className="text-h2 mt-2 text-ink">What Homeowners Say</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.reviews.slice(3, 6).map((r, i) => (
            <figure
              key={i}
              data-reveal=""
              style={revealDelay(i * 100)}
              className="hover-editorial flex flex-col justify-between rounded-2xl border border-line bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <StarIcon key={s} />
                    ))}
                  </span>
                  <GoogleGIcon className="h-4 w-4 shrink-0" />
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
              </div>
              <figcaption className="mt-5 border-t border-line pt-3.5 text-sm">
                <span className="font-semibold text-ink">{r.name}</span>{" "}
                <span className="text-muted">· {r.area}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-9" data-reveal="">
          {hasUrl ? (
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-editorial inline-flex items-center gap-2.5 rounded-[10px] border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink"
            >
              <GoogleGIcon className="h-4 w-4" />
              Read all {site.reviewCount ? `${site.reviewCount} ` : ""}Google reviews →
            </a>
          ) : (
            <span className="font-semibold text-ink">Read our Google reviews → {site.googleReviewsUrl}</span>
          )}
        </p>
      </div>
    </section>
  );
}

/* ---------- 9. Final CTA band (High-Contrast Deep Ink Band) ---------- */
export function FinalCta() {
  return (
    <section className="bg-[#0e1a2b] text-paper">
      <div data-reveal="" className={`${wrap} flex flex-col items-center gap-6 py-20 text-center md:py-28`}>
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#f0a46d]">
          Free On-Site Estimate · {site.warranty} Warranty
        </p>
        <h2 className="text-h2 max-w-2xl text-paper">
          {site.finalCta}
        </h2>
        <p className="max-w-xl text-base text-[#b8c2cf]">
          Diamond-ground prep, {site.installTime} polyaspartic installation, and a {site.warranty} guarantee across {site.serviceArea}.
        </p>
        <div className="mt-2 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <CallLink location="final_cta" label="Call Now" className={`${btnPrimary} w-full px-5`} />
          <a
            href="#quote"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-surface px-5 text-[15px] font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-paper hover:shadow-md active:translate-y-0"
          >
            Get Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. FAQ (Warm Paper Band) ---------- */
export function Faq() {
  return (
    <section id="faq" className="bg-paper py-16 md:py-24">
      <div className={`${wrap} max-w-3xl`}>
        <div data-reveal="">
          <p className={eyebrow}>Common Questions</p>
          <h2 className="text-h2 mt-2 text-ink">Questions</h2>
        </div>
        <div className="mt-9 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              data-reveal=""
              style={revealDelay(i * 60)}
              className="group rounded-2xl border border-line bg-surface px-6 transition duration-200 hover:border-line-strong/60"
            >
              <summary className="flex min-h-16 items-center justify-between gap-4 py-4 font-display text-lg font-medium text-ink">
                {f.q}
                <span aria-hidden="true" className="faq-sign flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sunken font-sans text-xl leading-none text-signal">
                  +
                </span>
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 11. Footer (Warm Parchment Band) ---------- */
export function Footer() {
  return (
    <footer className="border-t border-line bg-sunken text-muted">
      <div className={`${wrap} flex flex-col justify-between gap-4 py-12 text-sm sm:flex-row sm:items-center`}>
        <div className="space-y-1">
          <p className="font-display text-lg font-semibold text-ink">{site.businessName}</p>
          <p>CSLB #{site.cslbNumber} · Serving {site.serviceArea}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>
            <a href={site.phoneHref} data-location="footer" className="font-semibold text-signal underline hover:text-ink">
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {site.businessName} ·{" "}
            <a href="/privacy" className="underline hover:text-ink">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
