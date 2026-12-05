import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { ArtKind, Palette } from "@/content/site";

/**
 * Generated poster-like placeholder artwork (NK.art() in the prototype's shared.js). Fills its
 * positioned parent. Replaced by real pieces once they arrive (decision log § 8.3).
 */
export function Plate({ art, c, sizes = "340px" }: { art: ArtKind; c: Palette; sizes?: string }) {
  const [bg, fg, ac] = c;
  const style = { "--bg": bg, "--fg": fg, "--ac": ac } as CSSProperties;
  return (
    <div className={`art art--${art}`} style={style} aria-hidden="true">
      {inner(art, sizes)}
      <span className="art__ph">placeholder</span>
    </div>
  );
}

function inner(art: ArtKind, sizes: string): ReactNode {
  switch (art) {
    case "motion":
      return (
        <>
          <div className="a-orbit">
            <i />
            <i />
            <i />
          </div>
          <b className="a-big">01:24</b>
          <span className="a-cap">Explainer / UI motion</span>
        </>
      );
    case "social":
      return (
        <div className="a-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} className={i % 4 === 0 ? "x" : ""}>
              {i === 4 ? (
                <>
                  WHISTLE
                  <br />
                  PODU
                </>
              ) : null}
            </i>
          ))}
        </div>
      );
    case "expo":
      return (
        <>
          <div className="a-booth">
            <i className="w1" />
            <i className="w2" />
            <i className="fl" />
            <b>FYNXT</b>
          </div>
          <span className="a-cap">Booth 3×6m</span>
        </>
      );
    case "cgi":
      return (
        <>
          <div className="a-sphere" />
          <div className="a-floor" />
          <span className="a-cap">Render 0042</span>
        </>
      );
    case "ads":
      return (
        <>
          <b className="a-shout">
            PLAY
            <br />
            BIG.
          </b>
          <i className="a-slash" />
          <span className="a-cap">4:5 · 1:1 · 9:16</span>
        </>
      );
    case "print":
      return (
        <div className="a-poster">
          <Image src="/assets/desk-closeup.webp" alt="" width={1800} height={1343} sizes={sizes} />
          <b>
            Doha
            <br />
            in 4 days
          </b>
        </div>
      );
    case "brand":
      return (
        <>
          <b className="a-mono">AFX</b>
          <span className="a-cap">Mark / grid / type</span>
        </>
      );
    case "web":
      return (
        <div className="a-web">
          <i className="bar" />
          <b>
            Trade
            <br />
            smarter.
          </b>
          <i className="btn" />
          <i className="card c1" />
          <i className="card c2" />
        </div>
      );
    case "invite":
      return (
        <div className="a-invite">
          <i />
          <b>
            Save
            <br />
            the date
          </b>
          <span>12 · 02</span>
        </div>
      );
    case "concept":
      return (
        <>
          <div className="a-board">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i}>
                <s style={{ "--r": `${((i * 37) % 60) - 30}deg` } as CSSProperties} />
              </i>
            ))}
          </div>
          <span className="a-cap">Storyboard</span>
        </>
      );
    case "film":
      return (
        <>
          <div className="a-letter">
            <Image src="/assets/window-vertical.webp" alt="" width={1100} height={1945} sizes={sizes} />
          </div>
          <b className="a-tc">00:00:42:12</b>
        </>
      );
  }
}
