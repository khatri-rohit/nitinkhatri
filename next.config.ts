import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    transpilePackages: ["pdfjs-dist"],
    images: {
        // Keep optimized copies for 31 days (the default is 4 hours).
        minimumCacheTTL: 2678400,
    },
    async headers() {
        return [
            {
                source: "/work/:file(.+\\.(?:webp|mp4))",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                // Master reel: same bytes forever, so the browser can keep the whole file after the first sitting.
                source: "/assets/Nitin_Khatri_Portfolio_Motion_v6.mp4",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                // Not hashed: a day in the browser, then served stale while a fresh copy is fetched.
                source: "/assets/:file*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=86400, stale-while-revalidate=604800",
                    },
                ],
            },
            {
                source: "/pdf.worker.min.mjs",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
