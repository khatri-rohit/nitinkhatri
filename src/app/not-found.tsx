import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { Crosses, RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Not found | Nitin Khatri",
};

/**
 * A missing plate: the same sheet system as every page, the numeral out of register
 * (the inverse of the loader), two ways back, then the shared contact sheet.
 */
export default function NotFound() {
  return (
    <PageShell page="other" contactZ={2}>
      <Sheet className={s.sheet} z={1} labelledBy="nf-h">
        <RunningHead name="Not found" fact="no plate" />
        <figure className={s.plate} aria-hidden="true">
          <span className={s.num}>
            <span className={s.base}>404</span>
            <span className={s.ink}>404</span>
          </span>
          <Crosses />
        </figure>
        <div className={s.text}>
          <h1 id="nf-h" data-agent="nf-h">
            This sheet never came off the <em>press.</em>
          </h1>
          <p className={s.lede}>The page you asked for isn’t here.</p>
          <p className={s.links}>
            <Link className="cta" href="/" data-agent="home">
              Back home →
            </Link>
            <Link href="/work" data-agent="nav-work">
              All work →
            </Link>
          </p>
        </div>
      </Sheet>
    </PageShell>
  );
}
