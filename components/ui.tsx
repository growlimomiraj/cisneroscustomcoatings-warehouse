import Image from "next/image";
import type { ImageAsset } from "@/site.config";
import { site } from "@/site.config";

/** Buttons: accent background with #111827 text (AA contrast); secondary is white with a 1px border. */
export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 text-base font-bold text-ink-strong";
export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-ink bg-white px-5 text-base font-bold text-ink";

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" clipRule="evenodd" />
    </svg>
  );
}

/** Click-to-call link (phone_click is pushed by the inline script in <Tracking />). */
export function CallLink({ location, label = "Call Now", className = btnPrimary }: { location: string; label?: string; className?: string }) {
  return (
    <a href={site.phoneHref} data-location={location} className={className} aria-label={`${label} ${site.phoneDisplay}`}>
      <PhoneIcon />
      {label}
    </a>
  );
}

/** Fixed-ratio photo box: next/image (lazy by default) or a grey "Photo needed" placeholder. Never shifts layout. */
export function Photo({
  img,
  placeholder,
  sizes,
  aspect = "aspect-[4/3]",
  className = "",
}: {
  img: ImageAsset;
  placeholder: string;
  sizes: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-md border border-line bg-soft ${aspect} ${className}`}>
      {img ? (
        <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} quality={70} className="h-full w-full object-cover" />
      ) : (
        <div role="img" aria-label={`Photo placeholder: ${placeholder}`} className="flex h-full w-full items-center justify-center p-3 text-center text-sm font-semibold text-muted">
          Photo needed: {placeholder}
        </div>
      )}
    </div>
  );
}
