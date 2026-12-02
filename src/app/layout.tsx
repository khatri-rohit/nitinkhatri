import type { Metadata, Viewport } from "next";
import { WorkTransitionHost } from "@/components/work/WorkTransitionHost";
import { fontVariables } from "@/lib/fonts";
import { PRE_PAINT_SCRIPT } from "@/lib/motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nitin Khatri Portfolio",
  description:
    "Nitin Khatri is a graphic and motion designer in India. Fintech explainers, launch visuals, expo graphics, 3D product films, and campaign design.",
};

export const viewport: Viewport = {
  themeColor: "#f2efe6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The pre-paint script adds motion classes to <html> before hydration.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body>
        {children}
        <WorkTransitionHost />
      </body>
    </html>
  );
}
