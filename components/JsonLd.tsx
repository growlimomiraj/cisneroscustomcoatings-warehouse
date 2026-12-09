import { site } from "@/site.config";

/** LocalBusiness with config values only. No street address and no rating markup (none supplied). */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.businessName,
    telephone: site.phoneE164,
    url: `${site.siteUrl}${site.route}`,
    areaServed: site.serviceArea,
    description: "Epoxy garage floor coatings: flake, metallic and solid color.",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
