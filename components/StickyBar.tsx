import { CallLink, btnPrimary, btnSecondary } from "./ui";

/** Mobile only: always-visible bottom bar, two equal buttons. The page has matching bottom padding. */
export default function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
      <CallLink location="sticky_mobile" className={`${btnPrimary} w-full px-2`} />
      <a href="#quote" className={`${btnSecondary} w-full px-2`}>
        Free Quote
      </a>
    </div>
  );
}
