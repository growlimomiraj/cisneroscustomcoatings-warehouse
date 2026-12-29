import type { Metadata } from "next";
import { site, metaTitle, metaDescription } from "@/site.config";
import Header from "@/components/Header";
import StickyBar from "@/components/StickyBar";
import JsonLd from "@/components/JsonLd";
import ScrollReveal from "@/components/ScrollReveal";
import { Hero, TrustStrip, ReviewsMarquee, BeforeAfter, WhyLast, Finishes, HowItWorks, Reviews, FinalCta, Faq, Footer } from "@/components/Sections";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: site.route || "/" },
  openGraph: { title: metaTitle, description: metaDescription, url: site.route || "/", type: "website" },
};

export default function GarageEpoxyPage() {
  return (
    <div className="pb-[68px] md:pb-0">
      <JsonLd />
      <ScrollReveal />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <ReviewsMarquee />
        <BeforeAfter />
        <WhyLast />
        <Finishes />
        <HowItWorks />
        <Reviews />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}
