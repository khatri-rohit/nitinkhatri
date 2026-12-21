import type { ReactNode } from "react";
import { getReelVideo } from "@/lib/reel";
import { SheetsProvider } from "@/lib/sheets";
import { ContactSheet } from "./ContactSheet";
import { Header, type PageKey } from "./Header";

/**
 * One page: skip link, header, the sheets in <main>, and (by default) the shared contact sheet last.
 * The SheetsProvider owns smooth scroll and the stacked-sheet pins for this page.
 */
export function PageShell({
    page,
    contactZ,
    skipTo = "#main",
    skipLabel = "Skip to content",
    children,
}: {
    page: PageKey;
    /** z-index of the contact sheet; omit to leave the contact sheet out. */
    contactZ?: number;
    skipTo?: string;
    skipLabel?: string;
    children: ReactNode;
}) {
    return (
        <SheetsProvider hold={page !== "work" && page !== "cv"}>
            <a className="skip" href={skipTo}>
                {skipLabel}
            </a>
            <Header page={page} reelSrc={getReelVideo()} />
            <main id="main" tabIndex={-1}>
                {children}
                {contactZ !== undefined && (
                    <ContactSheet page={page} z={contactZ} />
                )}
            </main>
        </SheetsProvider>
    );
}
