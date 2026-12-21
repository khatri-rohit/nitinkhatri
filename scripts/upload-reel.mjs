/**
 * Upload the original reel to Vercel Blob, unchanged.
 *
 *   1. Create a public Blob store and connect it (see the README steps in chat).
 *   2. vercel env pull .env.local --yes
 *   3. npm run reel:blob
 *
 * Prints the public URL. Put that in REEL_VIDEO (server env, local + Vercel).
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { Readable } from "node:stream";
import { put } from "@vercel/blob";

const FILE = "public/assets/Nitin_Khatri_Portfolio_Motion_v6.mp4";
const PATH = "reel/Nitin_Khatri_Portfolio_Motion_v6.mp4";

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
    console.error(
        "Missing BLOB_READ_WRITE_TOKEN. Run: vercel env pull .env.local --yes",
    );
    process.exit(1);
}

delete process.env.VERCEL_OIDC_TOKEN;
if (!existsSync(FILE)) {
    console.error(`Missing ${FILE}`);
    process.exit(1);
}

const bytes = statSync(FILE).size;
console.log(
    `Uploading ${(bytes / 1048576).toFixed(1)} MB (multipart, original bytes)…`,
);

const blob = await put(PATH, Readable.toWeb(createReadStream(FILE)), {
    access: "public",
    token,
    multipart: true,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "video/mp4",
    cacheControlMaxAge: 31536000,
    onUploadProgress: ({ percentage }) => {
        process.stdout.write(`\r  ${percentage.toFixed(0)}%`);
    },
});

console.log(`\nPublic URL:\n${blob.url}\n`);
console.log("Then, once:");
console.log(`  vercel env add REEL_VIDEO production preview development`);
console.log("Paste that URL when asked, then:");
console.log("  vercel env pull .env.local --yes");
console.log("and restart next dev.");
