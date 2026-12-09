# Garage Floor Epoxy — landing page

Google Ads landing page at `/garage-epoxy` (Next.js App Router, Tailwind, Vercel).

## Fill in before launch
Every placeholder is in **`site.config.ts`** (anything still shown as `{{...}}` on the page is unfilled).
Photos go in `public/images/` (pre-optimized: each < 150 KB, hero < 200 KB), then set them in `site.config.ts` with `photo(...)`.

## Environment variables (Vercel → Settings → Environment Variables)
See `.env.example`: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM`, `LEAD_EMAIL`.

## Database
Run `supabase/migrations/001_leads.sql` in the Supabase SQL editor (works on a new project or the commercial page's project).

## How it works
- Pages are prerendered static HTML. Only `/api/leads` runs on the server.
- The form is a plain HTML POST (no client JS) → Supabase + Resend → 303 redirect to `/garage-epoxy/thank-you` (Google Ads conversion page, pushes `lead_form_submit`).
- One inline script: gclid/UTM capture (sessionStorage → hidden fields), `phone_click` on every `tel:` link, lazy GTM (only when `gtmId` is set).
- `noindex` defaults to true (`site.noindex`).

## Commands
```
npm install
npm run build
npm start
```
