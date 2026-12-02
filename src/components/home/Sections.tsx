import Image from "next/image";
import type { ReactNode } from "react";
import { Cross, Roll } from "@/components/ui/primitives";
import { BRANDS, DISCIPLINES, EMAIL, LINKEDIN_URL, ROLES, TOOLS } from "@/content/site";

/**
 * A stacked "sheet": on desktop each tall section pins at its bottom while the next one
 * slides over it (see HomeMotion). z-index rises down the page so later sheets cover earlier ones.
 */
function Sheet({
  id,
  z,
  className = "section",
  before,
  children,
}: {
  id: string;
  z: number;
  className?: string;
  before?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={className} id={id} data-sheet style={{ zIndex: z }}>
      {before}
      <div className="sheet" data-sheet-body>
        {children}
      </div>
      <div className="sheet-shade" aria-hidden="true" />
    </section>
  );
}

function SectionHead({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <div className="section__head">
      <h2 className="section__title">{title}</h2>
      <span className="rule-lit" />
      {kicker ? <span className="kicker">{kicker}</span> : null}
    </div>
  );
}

export function BrandsSection() {
  return (
    <Sheet
      id="work"
      z={2}
      className="section section--work"
      before={<span className="inkline" aria-hidden="true" />}
    >
      <SectionHead title="Brands and companies I’ve worked with" kicker={`${BRANDS.length} names`} />
      <ul className="brandwall">
        {BRANDS.map((name, i) => (
          <li className="brandwall__item" key={name}>
            <span className="brandwall__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="brandwall__name">{name}</span>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

export function DisciplinesSection() {
  return (
    <Sheet id="disciplines" z={3}>
      <SectionHead title="Browse by discipline" />
      <div className="index">
        {DISCIPLINES.map((d) => (
          <a className="index__row" href="#contact" key={d.n}>
            <span className="index__num">{d.n}</span>
            <span className="index__name">{d.name}</span>
            <p className="index__desc">{d.desc}</p>
          </a>
        ))}
      </div>
    </Sheet>
  );
}

export function ExperienceSection() {
  return (
    <Sheet id="experience" z={4}>
      <div className="dossier">
        <div className="dossier__side">
          <div className="dossier__stamp">
            <span>2026</span>
            <em>Ten years of sheets pulled</em>
          </div>
          <div className="dossier__plate">
            <Image
              src="/assets/window-vertical.webp"
              alt="Screenprint of a rain-streaked studio window at night"
              width={1100}
              height={1945}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
          </div>
        </div>
        <div>
          <SectionHead title="Experience" />
          <div className="roles">
            {ROLES.map((role) => (
              <div className="role" key={role.company}>
                <div className="role__date">{role.date}</div>
                <div>
                  <h3 className="role__company">
                    {role.current ? <i aria-hidden="true" /> : null}
                    {role.company}
                  </h3>
                  <p className="role__title">{role.title}</p>
                  <p className="role__text">{role.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Sheet>
  );
}

export function ToolkitSection() {
  return (
    <Sheet id="brands" z={5}>
      <div className="ledger ledger--solo">
        <div className="ledger__col">
          <h3>Toolkit</h3>
          <div>
            {TOOLS.map((tool) => (
              <div className="tool" key={tool.name}>
                <span className="tool__name">{tool.name}</span>
                <span className="tool__tag">{tool.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Sheet>
  );
}

export function ContactSection() {
  return (
    <section className="contact" id="contact" style={{ zIndex: 6 }}>
      <div className="contact__inner">
        <Cross style={{ top: 24, left: 0 }} />
        <Cross style={{ top: 24, right: 0 }} />
        <h2 className="contact__title" data-reveal>
          Have a role or project in mind?
        </h2>
        <p className="contact__lede" data-reveal>
          I’m looking for senior graphic, visual, and motion design roles. If this work fits your team or a
          project you have coming, I would like to hear from you.
        </p>
        <div data-reveal>
          <a className="mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <div className="contact__links" data-reveal>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            <Roll>Connect on LinkedIn</Roll>
          </a>
          <a href={`mailto:${EMAIL}?subject=Resume%20request`}>
            <Roll>Request the resume</Roll>
          </a>
        </div>
      </div>
      <div className="contact__plate" aria-hidden="true">
        <Image src="/assets/desk-closeup.webp" alt="" width={1800} height={1343} sizes="100vw" />
      </div>
    </section>
  );
}
