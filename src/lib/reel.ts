import "server-only";

const LOCAL = "/assets/Nitin_Khatri_Portfolio_Motion_v6.mp4";

/**
 * Public URL the browser should fetch. The file never passes through a Vercel Function:
 * `get()` / a route that streams Blob would pull 287MB into the server, then send it on
 * Fast Data Transfer. A public Blob URL is Blob Data Transfer, range-requestable, and cached
 * at the edge (see Vercel Blob docs). Token stays on the server.
 *
 * Set REEL_VIDEO (or NEXT_PUBLIC_REEL_VIDEO) to the Blob URL after `npm run reel:blob`.
 */
export function getReelVideo(): string {
    return (
        process.env.REEL_VIDEO ?? process.env.NEXT_PUBLIC_REEL_VIDEO ?? LOCAL
    );
}

export function reelOrigin(src: string): string | undefined {
    if (!src.startsWith("https://") && !src.startsWith("http://")) return;
    return new URL(src).origin;
}
