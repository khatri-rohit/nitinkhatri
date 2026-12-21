import type { Metadata, Viewport } from "next";
import { Loader } from "@/components/chrome/Loader";
import { Agent } from "@/components/agent/Agent";
import { fontVariables } from "@/lib/fonts";
import { PRE_PAINT_SCRIPT } from "@/lib/intro";
import "./globals.css";

const TITLE = "Nitin Khatri | Graphic & motion designer";
const DESCRIPTION =
    "Graphic and motion designer from India. Brand, campaign, motion and 3D for fintech, sport and travel.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: TITLE,
    description: DESCRIPTION,
    applicationName: "Nitin Khatri",
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: "website",
        locale: "en_IN",
        siteName: "Nitin Khatri",
    },
    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: DESCRIPTION,
    },
};

// Paper; the home page overrides it with its dark reel.
export const viewport: Viewport = {
    themeColor: "#f2efe6",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        // The pre-paint script marks <html> for the intro before first paint, so the page never flashes.
        <html lang="en" className={fontVariables} suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }}
                />
            </head>
            <body>
                <Loader />
                <Agent />
                {children}
            </body>
        </html>
    );
}
