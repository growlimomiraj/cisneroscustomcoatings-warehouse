import type { Metadata } from "next";
import { site, basePath } from "@/site.config";
import Header from "@/components/Header";
import { Footer } from "@/components/Sections";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.businessName}`,
  description: `How ${site.businessName} handles information you send through this website.`,
  alternates: { canonical: `${basePath}/privacy` },
};

const h2 = "pt-3 text-xl font-bold";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl space-y-3 px-4 py-12">
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm text-muted">Last updated: {site.privacyLastUpdated}</p>
        <h2 className={h2}>What we collect</h2>
        <p>When you ask for a quote, we collect your name, phone number, ZIP code, garage size and any message you add.</p>
        <h2 className={h2}>Why we collect it</h2>
        <p>Only to respond to your quote request and contact you about your project.</p>
        <h2 className={h2}>Cookies and analytics</h2>
        <p>
          We use Google Ads and Google Analytics cookies to measure our ads and site visits. You can block or delete
          cookies in your browser settings.
        </p>
        <h2 className={h2}>Who can see it</h2>
        <p>
          Our team, plus the services that store your request and send it to us by email. They may only use it to
          provide that service to us.
        </p>
        <h2 className={h2}>We don&apos;t sell your data</h2>
        <p>We never sell or rent your personal information, and we don&apos;t use it for anything unrelated to your quote.</p>
        <h2 className={h2}>How long we keep it</h2>
        <p>Only as long as we need it to quote and complete your project, or as the law requires.</p>
        <h2 className={h2}>Deleting your information</h2>
        <p>
          To see or delete what we hold about you, email {site.leadEmailDisplay}. We&apos;ll respond within a
          reasonable time.
        </p>
      </main>
      <Footer />
    </>
  );
}
