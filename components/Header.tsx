import Image from "next/image";
import { site } from "@/site.config";
import { CallLink } from "./ui";

/** Sticky header matching logo dark charcoal (#232323) with crisp nav links and Call Now CTA. */
export default function Header({ showCall = true }: { showCall?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#232323]/95 backdrop-blur-md shadow-[0_1px_0_rgb(14_26_43/0.12)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href={site.route || "/"} className="shrink-0 transition-opacity duration-200 hover:opacity-90">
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
            <span className="font-display text-lg font-semibold text-paper">{site.businessName}</span>
          )}
        </a>

        <nav aria-label="Page sections" className="hidden items-center gap-7 text-sm font-medium text-paper/80 md:flex">
          <a href="#before-after" className="transition-colors duration-200 hover:text-paper">Before &amp; After</a>
          <a href="#finishes" className="transition-colors duration-200 hover:text-paper">Finishes</a>
          <a href="#reviews" className="transition-colors duration-200 hover:text-paper">Reviews</a>
          <a href="#faq" className="transition-colors duration-200 hover:text-paper">FAQ</a>
        </nav>

        {showCall ? (
          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              data-location="header_phone_text"
              className="hidden text-sm font-medium text-paper/90 transition-colors duration-200 hover:text-[#f0a46d] lg:inline"
            >
              {site.phoneDisplay}
            </a>
            <CallLink
              location="header"
              label="Call Now"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-signal px-4 text-sm font-semibold text-white shadow-[inset_0_-1px_0_rgb(0_0_0/0.15)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#964008] hover:shadow-md active:translate-y-0 sm:px-5 sm:text-[15px]"
            />
          </div>
        ) : null}
      </div>
    </header>
  );
}
