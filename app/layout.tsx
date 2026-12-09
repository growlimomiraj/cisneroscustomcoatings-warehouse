import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/site.config";
import Tracking from "@/components/Tracking";

// System font stack only (no web-font request).
export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#232323",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" style={{ ["--accent" as string]: site.brandAccent }}>
      <body className="bg-white text-ink antialiased">
        {children}
        <Tracking />
      </body>
    </html>
  );
}
