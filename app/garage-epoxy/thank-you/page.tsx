import type { Metadata } from "next";
import { site } from "@/site.config";
import Header from "@/components/Header";
import { Footer } from "@/components/Sections";
import { CallLink } from "@/components/ui";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Thank You | ${site.businessName}`,
  robots: { index: false, follow: false },
};

/** Google Ads conversion page. Pushes lead_form_submit (only reached after a successful submit). */
export default function ThankYouPage() {
  return (
    <>
      <Header showCall={false} />
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">Thanks, we got your request.</h1>
        <p className="mt-3 text-lg text-muted">We&apos;ll call you soon. Need us sooner?</p>
        <div className="mt-8 flex justify-center">
          <CallLink location="thank_you" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-8 text-lg font-bold text-ink-strong sm:w-auto" />
        </div>
      </main>
      <Footer />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"lead_form_submit",service:"garage"});`,
        }}
      />
    </>
  );
}
