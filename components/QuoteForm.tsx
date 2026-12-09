import { site } from "@/site.config";
import { btnPrimary } from "./ui";

const field = "block w-full min-h-12 rounded-md border border-[#9ca3af] bg-white px-3 text-base text-ink";
const label = "mb-1 block text-sm font-semibold text-ink";

/**
 * Plain HTML form: no React, no client JS. Posts to /api/leads, which redirects (303) to the
 * thank-you page on success or back here with ?error=1. Browser-native validation (required/pattern)
 * catches most mistakes before submit; the server validates again.
 */
export default function QuoteForm() {
  return (
    <form action="/api/leads" method="post" className="relative rounded-md border border-line bg-white p-5 text-ink md:p-6">
      <h2 className="text-2xl font-bold leading-tight">Get Your Free Quote</h2>

      <p id="form-error" hidden className="mt-3 rounded-md border border-danger px-3 py-2 text-sm font-semibold text-danger" role="alert">
        Something went wrong. Please check your details or call us.
      </p>

      <div className="mt-4 grid gap-4">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={120} className={field} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={label}>Phone</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} maxLength={20} title="Enter a 10-digit phone number" className={field} />
          </div>
          <div>
            <label htmlFor="zip" className={label}>ZIP</label>
            <input id="zip" name="zip" type="text" autoComplete="postal-code" inputMode="numeric" required pattern="\d{5}" maxLength={5} title="Enter a 5-digit ZIP code" className={field} />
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
          <textarea id="message" name="message" rows={3} maxLength={1000} className={`${field} py-2`} />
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

      <button type="submit" className={`${btnPrimary} mt-5 w-full text-lg`}>
        Get My Free Quote
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        By submitting, you agree to be contacted about your quote. See our{" "}
        <a href="/privacy" className="font-semibold text-ink underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
