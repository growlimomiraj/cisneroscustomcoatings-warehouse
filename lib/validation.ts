import { site } from "@/site.config";

export type Lead = {
  name: string;
  phone: string;
  zip: string;
  service: "garage";
  size: string;
  message: string;
  gclid: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, " ").trim().slice(0, max) : "";

export function parseLead(raw: Record<string, unknown>): { lead?: Lead; errors: string[]; spam: boolean } {
  // Honeypot: real users never see or fill "website"
  const spam = clean(raw.website).length > 0;

  const lead: Lead = {
    name: clean(raw.name, 120),
    phone: clean(raw.phone, 40),
    zip: clean(raw.zip, 10),
    service: "garage",
    size: clean(raw.size, 20),
    message: clean(raw.message, 1000),
    gclid: clean(raw.gclid, 300),
    utm_source: clean(raw.utm_source, 200),
    utm_medium: clean(raw.utm_medium, 200),
    utm_campaign: clean(raw.utm_campaign, 200),
  };

  const errors: string[] = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) errors.push("Please enter a valid phone number.");
  if (!/^\d{5}$/.test(lead.zip)) errors.push("Please enter a 5-digit ZIP code.");
  if (!(site.garageSizes as readonly string[]).includes(lead.size)) errors.push("Please choose a garage size.");

  return { lead: errors.length ? undefined : lead, errors, spam };
}
