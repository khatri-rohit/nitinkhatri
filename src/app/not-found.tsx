import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Not found — Nitin Khatri",
};

/** A single v2 sheet in the same system as every page: running head, poster numeral, two ways back. */
export default function NotFound() {
  return (
    <PageShell page="other" contactZ={2}>
      <Sheet className={s.sheet} z={1} labelledBy="nf-h">
        <RunningHead name="Not found" fact="404" />
        <div className={s.body}>
          <h1 id="nf-h" className={s.poster}>
            4<span>0</span>4
          </h1>
          <p className={s.lede}>This sheet never came off the press. The page you asked for isn’t here.</p>
          <p className={`${s.links} mono`}>
            <Link href="/">Back home →</Link>
            <Link href="/work">All work →</Link>
          </p>
        </div>
      </Sheet>
    </PageShell>
  );
}
