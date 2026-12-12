import type { Metadata, Viewport } from "next";
import { Loader } from "@/components/chrome/Loader";
import { Agent } from "@/components/agent/Agent";
import { fontVariables } from "@/lib/fonts";
import { PRE_PAINT_SCRIPT } from "@/lib/intro";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nitin Khatri — Graphic & motion designer",
  description: "Graphic and motion designer from India. Brand, campaign, motion and 3D for fintech, sport and travel.",
};

// Paper; the home page overrides it with its dark reel.
export const viewport: Viewport = {
  themeColor: "#f2efe6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The pre-paint script marks <html> for the intro before first paint, so the page never flashes.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body>
        <Loader />
        <Agent />
        {children}
      </body>
    </html>
  );
}
