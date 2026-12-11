import type { CSSProperties } from "react";
import Image from "next/image";
import { site, faqs } from "@/site.config";
import QuoteForm from "./QuoteForm";
import { CallLink, CheckIcon, Photo, btnPrimary } from "./ui";

const wrap = "mx-auto max-w-6xl px-4";
const eyebrow = "text-xs font-extrabold uppercase tracking-[0.14em] text-[#b45309]";
const h2 = "mt-1.5 text-2xl font-extrabold tracking-tight text-ink-strong md:text-4xl";
const revealDelay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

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
      <span className="text-sm font-medium text-muted">
        {site.reviewCount ? `${site.reviewCount} Google reviews` : "Google rating"}
      </span>
    </>
  );

  return (
    <section className="relative overflow-hidden bg-[#232323]">
      {img ? (
        <>
          <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={75} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/45" aria-hidden="true" />
        </>
      ) : null}
      <div className={`${wrap} relative grid gap-8 py-10 md:py-16 lg:grid-cols-[1.12fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12`}>
        <div className="text-white lg:col-start-1 lg:row-start-1">
          <div className="animate-hero inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white/95 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            {site.installTime} Polyaspartic Installation · CSLB #{site.cslbNumber}
          </div>
          <h1 className="animate-hero-delay-1 mt-4 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            {site.hero.h1}
          </h1>
          <p className="animate-hero-delay-2 mt-4 max-w-xl text-lg text-white/90 md:text-xl">
            {site.hero.sub} Installed in {site.installTime}.
          </p>
        </div>

        <div id="quote" className="animate-hero-delay-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <QuoteForm />
        </div>

        <div className="animate-hero-delay-3 space-y-6 lg:col-start-1 lg:row-start-2">
          <ul className="space-y-2.5 text-white">
            {[
              "Free on-site quote",
              `Licensed & insured (CSLB #${site.cslbNumber})`,
              `Serving ${site.serviceArea}`,
            ].map((b) => (
              <li key={b} className="flex items-center gap-2.5 font-semibold">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/25 text-amber-400">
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#b45309] px-6 text-base font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#c25e0c] hover:shadow-xl active:translate-y-0"
              />
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/75 bg-black/40 px-6 text-base font-bold text-white backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/15 active:translate-y-0"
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
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  {ratingBadgeContent}
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-ink shadow-lg">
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
function StatIcon({ kind }: { kind: "star" | "shield" | "award" | "warranty" }) {
  const cls = "h-5 w-5";
  if (kind === "star") {
    return <StarIcon className={cls} />;
  }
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
    {
      icon: "star" as const,
      big: `${site.googleRating} / 5`,
      small: site.reviewCount ? `${site.reviewCount} Google Reviews` : "Google Rating",
    },
    {
      icon: "shield" as const,
      big: "Licensed",
      small: `& Insured · #${site.cslbNumber}`,
    },
    {
      icon: "award" as const,
      big: `${site.years} Years`,
      small: "Local Experience",
    },
    {
      icon: "warranty" as const,
      big: site.warranty,
      small: "Guaranteed Warranty",
    },
  ];

  return (
    <section aria-label="Why homeowners trust us" className="relative border-y border-white/10 bg-[#1c1c1c] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" aria-hidden="true" />
      <ul className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
        {items.map((t, i) => (
          <li
            key={i}
            data-reveal=""
            style={revealDelay(i * 70)}
            className={`group flex flex-col items-center justify-center gap-2.5 px-3 py-6 text-center transition-colors duration-200 hover:bg-white/[0.04] sm:flex-row sm:text-left ${
              i % 2 ? "border-l border-white/10" : ""
            } ${i > 1 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-400/25 transition-transform duration-200 group-hover:scale-105">
              <StatIcon kind={t.icon} />
            </span>
            <div className="min-w-0">
              <span className="block break-words text-xl font-extrabold tracking-tight text-white md:text-2xl">
                {t.big}
              </span>
              <span className="block text-xs font-medium text-white/70 sm:text-sm">
                {t.small}
              </span>
            </div>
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
    <section aria-label="Customer reviews" className="reviews-marquee-mask overflow-hidden border-b border-line bg-soft py-6">
      <div className="reviews-marquee-track flex w-max gap-4 px-2">
        {items.map((r, i) => (
          <figure
            key={i}
            aria-hidden={i >= site.reviews.length ? "true" : undefined}
            className="w-[320px] shrink-0 rounded-xl border border-line bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:w-[360px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} />
                ))}
              </span>
              <GoogleGIcon className="h-4 w-4 shrink-0" />
            </div>
            <blockquote className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-xs">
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
    <section id="before-after" className={`${wrap} py-14 md:py-20`}>
      <div data-reveal="">
        <p className={eyebrow}>Real Transformations</p>
        <h2 className={h2}>See the Difference</h2>
        <p className="mt-2 max-w-2xl text-base text-muted">
          From stained, dusty concrete to a bright, showroom-grade floor in {site.installTime}.
        </p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {site.images.beforeAfter.map((p, i) => (
          <figure
            key={i}
            data-reveal=""
            style={revealDelay(i * 100)}
            className="rounded-xl border border-line bg-white p-3.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="grid grid-cols-2 gap-2.5">
              {(["before", "after"] as const).map((k) => (
                <div key={k} className="group relative">
                  <Photo img={p[k]} placeholder={`${k === "before" ? "Before" : "After"} ${i + 1}`} sizes="(min-width: 1024px) 180px, 50vw" aspect="aspect-square" />
                  <span
                    className={`pointer-events-none absolute left-2 top-2 rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${
                      k === "before" ? "bg-black/75 text-white" : "bg-[#b45309] text-white"
                    }`}
                  >
                    {k === "before" ? "Before" : "After"}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-sm font-semibold text-ink">{p.caption}</figcaption>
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
      <div className={`${wrap} py-14 md:py-20`}>
        <div data-reveal="">
          <p className={eyebrow}>Industrial-Grade Prep</p>
          <h2 className={h2}>Why Our Floors Last</h2>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {site.whyLast.map((w, i) => (
            <li
              key={w.text}
              data-reveal=""
              style={revealDelay(i * 80)}
              className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 font-semibold text-ink shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#b45309]">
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

/* ---------- 6. Finish options ---------- */
export function Finishes() {
  return (
    <section id="finishes" className={`${wrap} py-14 md:py-20`}>
      <div data-reveal="">
        <p className={eyebrow}>Custom Style</p>
        <h2 className={h2}>Pick Your Finish</h2>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {site.finishes.map((f, i) => (
          <article
            key={f.key}
            data-reveal=""
            style={revealDelay(i * 100)}
            className="group rounded-xl border border-line bg-white p-3.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
          >
            <Photo img={site.images.finishes[f.key]} placeholder={`${f.name} finish`} sizes="(min-width: 640px) 320px, 100vw" />
            <h3 className="mt-4 text-lg font-extrabold text-ink-strong">{f.name}</h3>
            <p className="mt-1 text-sm text-muted">{f.line}</p>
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
    { t: "Prep & install", d: "Diamond-grind, repair cracks, and coat." },
    { t: `Park on it in ${site.cureTime}`, d: "Your new floor is cured and ready to use." },
  ];
  return (
    <section className="border-y border-line bg-soft">
      <div className={`${wrap} py-14 md:py-20`}>
        <div data-reveal="">
          <p className={eyebrow}>Simple Process</p>
          <h2 className={h2}>How It Works</h2>
        </div>
        <ol className="relative mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={i}
              data-reveal=""
              style={revealDelay(i * 100)}
              className="flex gap-4 rounded-xl border border-line bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b45309] text-lg font-extrabold text-white shadow-sm" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink-strong">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.t}
                </h3>
                <p className="mt-1 text-sm text-muted">{s.d}</p>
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
    <section id="reviews" className={`${wrap} py-14 md:py-20`}>
      <div data-reveal="">
        <p className={eyebrow}>Verified 5-Star Feedback</p>
        <h2 className={h2}>What Homeowners Say</h2>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {site.reviews.slice(3, 6).map((r, i) => (
          <figure
            key={i}
            data-reveal=""
            style={revealDelay(i * 100)}
            className="flex flex-col justify-between rounded-xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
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
              <blockquote className="mt-4 text-sm leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            </div>
            <figcaption className="mt-5 border-t border-line pt-3 text-sm">
              <span className="font-bold text-ink-strong">{r.name}</span>{" "}
              <span className="text-muted">· {r.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8" data-reveal="">
        {hasUrl ? (
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md"
          >
            <GoogleGIcon className="h-4 w-4" />
            Read all {site.reviewCount ? `${site.reviewCount} ` : ""}Google reviews →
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
    <section className="relative overflow-hidden bg-[#232323] text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.25),transparent_55%)]"
        aria-hidden="true"
      />
      <div data-reveal="" className={`${wrap} relative flex flex-col items-center gap-6 py-16 text-center md:py-20`}>
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-400">
          Free On-Site Estimate · {site.warranty} Warranty
        </p>
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          {site.finalCta}
        </h2>
        <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <CallLink location="final_cta" label="Call Now" className={`${btnPrimary} w-full px-5`} />
          <a
            href="#quote"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/75 bg-white/10 px-5 text-base font-bold text-white backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/20 active:translate-y-0"
          >
            Get Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. FAQ ---------- */
export function Faq() {
  return (
    <section id="faq" className={`${wrap} max-w-3xl py-14 md:py-20`}>
      <div data-reveal="">
        <p className={eyebrow}>Common Questions</p>
        <h2 className={h2}>Questions</h2>
      </div>
      <div className="mt-8 space-y-3">
        {faqs.map((f, i) => (
          <details
            key={f.q}
            data-reveal=""
            style={revealDelay(i * 60)}
            className="group rounded-xl border border-line bg-white px-5 transition duration-200 hover:border-amber-300/80 hover:shadow-sm"
          >
            <summary className="flex min-h-14 items-center justify-between gap-4 py-3.5 font-bold text-ink-strong">
              {f.q}
              <span aria-hidden="true" className="faq-sign flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-soft text-xl leading-none text-[#b45309]">
                +
              </span>
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- 11. Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1a1a1a] text-white/75">
      <div className={`${wrap} flex flex-col justify-between gap-4 py-10 text-sm sm:flex-row sm:items-center`}>
        <div className="space-y-1">
          <p className="text-base font-bold text-white">{site.businessName}</p>
          <p>CSLB #{site.cslbNumber} · Serving {site.serviceArea}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>
            <a href={site.phoneHref} data-location="footer" className="font-bold text-amber-400 underline hover:text-amber-300">
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {site.businessName} ·{" "}
            <a href="/privacy" className="underline hover:text-white">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
