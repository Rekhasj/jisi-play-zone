import type { NextConfig } from "next";
import { BUSINESS } from "./src/data/site";

const nextConfig: NextConfig = {
  // The printed Instagram QR opens www.jisiplayzone.com/instagram, which forwards to our profile.
  // When the Instagram username changes, update BUSINESS.instagram in src/data/site.ts and the QR keeps working.
  // Must stay temporary (permanent: false), or phones remember the old profile.
  async redirects() {
    return [{ source: "/instagram", destination: BUSINESS.instagram, permanent: false }];
  },
  webpack: (config, { dev }) => {
    // On Windows the dev server's on-disk webpack cache sometimes gets corrupted
    // ("Caching failed for pack … rename"), which breaks the page with a 500 error.
    // Keeping the cache in memory during development avoids that. Production builds are unaffected.
    if (dev) config.cache = { type: "memory" };
    return config;
  },
};

export default nextConfig;
