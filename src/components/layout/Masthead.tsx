import Link from "next/link";
import { ArrowIcon, Roll } from "@/components/ui/primitives";

type Page = "home" | "gallery" | "other";

/**
 * On the home page, section links are plain hashes (smooth-scrolled by Lenis in HomeMotion).
 * From the gallery they point back to the home page section.
 */
export function Masthead({ page }: { page: Page }) {
  const section = (id: string) => (page === "home" ? `#${id}` : `/#${id}`);
  const SectionLink = page === "home" ? "a" : Link;

  return (
    <header className="masthead">
      <div className="masthead__row">
        <SectionLink className="wordmark" href={page === "home" ? "#top" : "/"}>
          Nitin Khatri <span>Graphic &amp; Motion</span>
        </SectionLink>
        <nav className="nav" aria-label="Sections">
          <Link className="nav__work" href="/work" aria-current={page === "gallery" ? "page" : undefined}>
            <Roll>Work</Roll>
          </Link>
          <SectionLink href={section("work")}>
            <Roll>Brands</Roll>
          </SectionLink>
          <SectionLink href={section("disciplines")}>
            <Roll>Disciplines</Roll>
          </SectionLink>
          <SectionLink href={section("experience")}>
            <Roll>Experience</Roll>
          </SectionLink>
          <SectionLink className="talk" href={section("contact")}>
            <Roll>Let’s talk</Roll> <ArrowIcon />
          </SectionLink>
        </nav>
      </div>
    </header>
  );
}
