import { site, basePath } from "@/site.config";
import { btnPrimary } from "./ui";

const field =
  "block w-full min-h-12 rounded-[6px] border border-line-strong/70 bg-surface px-3.5 text-[15px] text-ink transition duration-150 placeholder:text-muted/65 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/20";
const label = "mb-1.5 block text-sm font-medium text-ink";

/**
 * Plain HTML form: no React, no client JS. Posts to /api/leads, which redirects (303) to the
 * thank-you page on success or back here with ?error=1. Browser-native validation (required/pattern)
 * catches most mistakes before submit; the server validates again.
 */
export default function QuoteForm() {
  return (
    <form
      action={`${basePath}/api/leads`}
      method="post"
      className="shadow-editorial relative overflow-hidden rounded-2xl border border-line bg-surface p-6 text-ink md:p-7"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-signal" aria-hidden="true" />

      <div>
        <h2 className="text-h3 text-ink">Get Your Free Quote</h2>
        <p className="mt-1 text-sm text-muted">Free on-site estimate · No obligation</p>
      </div>

      <p id="form-error" hidden className="mt-3 rounded-[6px] border border-danger bg-red-50 px-3 py-2 text-sm font-medium text-danger" role="alert">
        Something went wrong. Please check your details or call us.
      </p>

      <div className="mt-5 grid gap-3.5">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" required minLength={2} maxLength={120} className={field} />
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={label}>Phone</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(661) 555-0123" required minLength={10} maxLength={20} title="Enter a 10-digit phone number" className={field} />
          </div>
          <div>
            <label htmlFor="zip" className={label}>ZIP</label>
            <input id="zip" name="zip" type="text" autoComplete="postal-code" inputMode="numeric" placeholder="93301" required pattern="\d{5}" maxLength={5} title="Enter a 5-digit ZIP code" className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="size" className={label}>Garage size</label>
          <select id="size" name="size" required defaultValue="" className={field}>
            <option value="" disabled>Select size</option>
            {site.garageSizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className={label}>
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea id="message" name="message" rows={2} placeholder="Tell us about your garage or preferred finish" maxLength={1000} className={`${field} py-2.5`} />
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {/* Filled from the URL / sessionStorage by the inline script */}
      <input type="hidden" name="gclid" />
      <input type="hidden" name="utm_source" />
      <input type="hidden" name="utm_medium" />
      <input type="hidden" name="utm_campaign" />

      <button type="submit" className={`${btnPrimary} mt-5 w-full py-3 text-base`}>
        Get My Free Quote
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        By submitting, you agree to be contacted about your quote. See our{" "}
        <a href={`${basePath}/privacy`} className="font-medium text-ink underline hover:text-signal">Privacy Policy</a>.
      </p>
    </form>
  );
}
