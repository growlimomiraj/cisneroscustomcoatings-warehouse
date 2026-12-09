import type { NextConfig } from "next";

/**
 * Pages are prerendered as static HTML (each page sets `dynamic = "force-static"`).
 * Not using `output: "export"` because that disables the /api/leads route handler the form needs;
 * on Vercel the pages are still served as static files and only /api/leads runs as a function.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // ~4 KB of Tailwind CSS goes inside the HTML: no render-blocking stylesheet request for first-time Ads visitors.
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [160, 320, 480],
  },
  async redirects() {
    return [{ source: "/", destination: "/garage-epoxy", permanent: false }];
  },
};

export default nextConfig;
