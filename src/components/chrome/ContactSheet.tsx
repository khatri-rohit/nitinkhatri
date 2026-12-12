import Image from "next/image";
import Link from "next/link";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { EMAIL, LINKEDIN } from "@/content/site";
import { MailRow } from "./MailRow";
import type { PageKey } from "./Header";

/**
 * The light closing sheet, the same on every page. The email appears here and nowhere else
 * (decision log § 6); the header's Email pill links to this sheet.
 */
export function ContactSheet({ page, z }: { page: PageKey; z: number }) {
  return (
    <Sheet id="contact" className="s-contact" z={z} labelledBy="c-h" shade={false}>
      <RunningHead name="Contact" fact="India · working worldwide" />
      <div className="contact__top">
        <h2 id="c-h" data-agent="contact-h">
          Let’s make the
          <br />
          next <span>one.</span>
        </h2>
        <MailRow email={EMAIL} linkedin={LINKEDIN} />
      </div>
      <div className="contact__plate">
        <Image src="/assets/desk-closeup.webp" alt="" fill sizes="100vw" />
      </div>
      <footer className="contact__foot mono">
        <span>Nitin Khatri</span>
        <span>{page === "about" ? <Link href="/work">All work →</Link> : <Link href="/about">About Nitin →</Link>}</span>
        <span>© 2026</span>
      </footer>
    </Sheet>
  );
}
