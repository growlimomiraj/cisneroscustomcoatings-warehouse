import Image from "next/image";
import { site } from "@/site.config";
import { CallLink, btnPrimary } from "./ui";

/** Logo left, click-to-call right. Bar color matches the logo's own background (#232323). */
export default function Header({ showCall = true }: { showCall?: boolean }) {
  return (
    <header className="bg-[#232323]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href={site.route} className="shrink-0">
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
        {showCall ? (
          <CallLink
            location="header"
            label={site.phoneDisplay}
            className={`${btnPrimary} whitespace-nowrap px-3 text-sm sm:px-5 sm:text-base`}
          />
        ) : null}
      </div>
    </header>
  );
}
