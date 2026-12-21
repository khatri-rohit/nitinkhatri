import type { Metadata, Viewport } from "next";
import { preconnect, prefetchDNS, preload } from "react-dom";
import { PageShell } from "@/components/chrome/PageShell";
import { Theatre } from "@/components/reel/Theatre";
import { getReelVideo, reelOrigin } from "@/lib/reel";

export const metadata: Metadata = {
    title: "Reel | Nitin Khatri",
    description: "The motion reel, with sound.",
    openGraph: {
        title: "Reel | Nitin Khatri",
        description: "The motion reel, with sound.",
        images: [{ url: "/assets/reel.webp" }],
    },
    twitter: {
        title: "Reel | Nitin Khatri",
        description: "The motion reel, with sound.",
        images: ["/assets/reel.webp"],
    },
};

export const viewport: Viewport = {
    themeColor: "#0c0d0c",
};

export default function ReelPage() {
    const src = getReelVideo();
    const origin = reelOrigin(src);
    if (origin) {
        prefetchDNS(origin);
        preconnect(origin);
    }
    preload(src, { as: "video", type: "video/mp4" });
    return (
        <PageShell page="reel" contactZ={2} skipLabel="Skip to the reel">
            <Theatre src={src} />
        </PageShell>
    );
}
