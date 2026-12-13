import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Keep optimized copies for 31 days (the default is 4 hours).
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: "/work/:file(.+\\.(?:webp|mp4))",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Not hashed: a day in the browser, then served stale while a fresh copy is fetched.
        source: "/assets/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
