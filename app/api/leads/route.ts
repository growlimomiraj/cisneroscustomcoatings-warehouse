import { NextResponse } from "next/server";
import { site } from "@/site.config";
import { parseLead, type Lead } from "@/lib/validation";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Insert into Supabase `leads` (REST API, service-role key stays on the server). */
async function saveToSupabase(lead: Lead) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase not configured");
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    // service_line keeps garage leads apart if this table is shared with the commercial page
    body: JSON.stringify({ ...lead, service_line: "garage" }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
}

/**
 * Forward the lead to the main website's form-submission webhooks (LEAD_WEBHOOK_URLS, comma-separated),
 * in the same shape Webflow sends for the site's own "Contact 1 Form", so it lands in the same pipeline.
 */
async function forwardToWebhooks(lead: Lead) {
  const urls = (process.env.LEAD_WEBHOOK_URLS ?? "").split(",").map((u) => u.trim()).filter(Boolean);
  if (!urls.length) throw new Error("Lead webhooks not configured");
  const [first = "", ...rest] = lead.name.split(/\s+/);
  const payload = {
    name: "Contact 1 Form",
    site: process.env.WEBFLOW_SITE_ID ?? "",
    data: {
      "First Name": first,
      "Last Name": rest.join(" "),
      "Email": "",
      "Phone": lead.phone,
      "Street Address": "",
      "City": "",
      "State": "",
      "Zipcode": lead.zip,
      "How Did You Hear About Us": "Garage Epoxy landing page",
      "Floor Size In Sq Feet": `${lead.size} garage`,
      "Tell Us More About Your Floor": lead.message,
      "Landing Page": "/garage-epoxy",
      gclid: lead.gclid,
      utm_source: lead.utm_source,
      utm_medium: lead.utm_medium,
      utm_campaign: lead.utm_campaign,
    },
    d: new Date().toISOString(),
    _id: crypto.randomUUID(),
  };
  const sent = await Promise.allSettled(
    urls.map(async (u) => {
      const res = await fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
    }),
  );
  sent.forEach((r) => r.status === "rejected" && console.error("[leads] webhook", r.reason));
  if (!sent.some((r) => r.status === "fulfilled")) throw new Error("All lead webhooks failed");
}

/** Email notification via Resend to LEAD_EMAIL ({{LEAD_EMAIL}}). */
async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL;
  const from = process.env.RESEND_FROM;
  if (!key || !to || !from) throw new Error("Resend not configured");
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["ZIP", lead.zip],
    ["Garage size", lead.size],
    ["Message", lead.message],
    ["gclid", lead.gclid],
    ["UTM", [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ")],
  ];
  const html = `<h2>New garage epoxy lead</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v || "—")}</td></tr>`)
    .join("")}</table>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: `New garage epoxy lead: ${lead.size} — ${lead.name}`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

// Path-only Location: the browser resolves it against the public URL, whatever host the function sees.
const go = (_req: Request, path: string) => new NextResponse(null, { status: 303, headers: { Location: path } });

/** The form is a plain HTML POST: always answer with a 303 redirect (thank-you or back with ?error=1). */
export async function POST(req: Request) {
  let raw: Record<string, unknown> = {};
  try {
    raw = Object.fromEntries((await req.formData()).entries());
  } catch {
    return go(req, `${site.route || "/"}?error=1#quote`);
  }

  const { lead, errors, spam } = parseLead(raw);
  // Honeypot hit: pretend success, store nothing.
  if (spam) return go(req, `${site.route}/thank-you`);
  if (!lead) {
    console.warn("[leads] rejected:", errors.join(" "));
    return go(req, `${site.route || "/"}?error=1#quote`);
  }

  // Store + notify in parallel; the lead counts as captured if either succeeds.
  const results = await Promise.allSettled([forwardToWebhooks(lead), saveToSupabase(lead), sendEmail(lead)]);
  results.forEach((r) => r.status === "rejected" && console.error("[leads]", r.reason));
  if (!results.some((r) => r.status === "fulfilled")) return go(req, `${site.route || "/"}?error=1#quote`);

  return go(req, `${site.route}/thank-you`);
}
