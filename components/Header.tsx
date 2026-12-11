import Image from "next/image";
import { site } from "@/site.config";
import { CallLink } from "./ui";

/** Sticky dark header: logo left, quick anchor links on desktop, click-to-call right. */
export default function Header({ showCall = true }: { showCall?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#232323]/95 backdrop-blur-md shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href={site.route} className="shrink-0 transition-opacity duration-200 hover:opacity-90">
          {site.logo ? (
            <Image
              src={site.logo.src}
              alt={site.businessName}
              width={site.logo.width}
              height={site.logo.height}
              sizes="185px"
              quality={75}
              loading="eager"
              className="h-10 w-auto"
            />
          ) : (
            <span className="text-lg font-bold text-white">{site.businessName}</span>
          )}
        </a>

        <nav aria-label="Page sections" className="hidden items-center gap-6 text-sm font-semibold text-white/80 md:flex">
          <a href="#before-after" className="transition-colors duration-200 hover:text-white">Before &amp; After</a>
          <a href="#finishes" className="transition-colors duration-200 hover:text-white">Finishes</a>
          <a href="#reviews" className="transition-colors duration-200 hover:text-white">Reviews</a>
          <a href="#faq" className="transition-colors duration-200 hover:text-white">FAQ</a>
        </nav>

        {showCall ? (
          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              data-location="header_phone_text"
              className="hidden text-sm font-bold text-white/90 transition-colors duration-200 hover:text-amber-400 lg:inline"
            >
              {site.phoneDisplay}
            </a>
            <CallLink
              location="header"
              label="Call Now"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#b45309] px-4 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#c25e0c] hover:shadow-md active:translate-y-0 sm:px-5 sm:text-base"
            />
          </div>
        ) : null}
      </div>
    </header>
  );
}
