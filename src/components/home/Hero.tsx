import { BinaryPortrait } from "@/components/binary/BinaryPortrait";
import { ArrowIcon, Cross, Roll } from "@/components/ui/primitives";
import { PORTRAITS } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" data-sheet style={{ zIndex: 1 }}>
      <div className="hero__inner" data-sheet-body>
        <div className="hero__body">
          <figure className="hero__portrait">
            <BinaryPortrait
              alt="Nitin Khatri as a video editor, drawn in binary code"
              grid={PORTRAITS.hero.grid}
              still={PORTRAITS.hero.still}
              priority
            />
          </figure>
          <div className="hero__text">
            <h1 className="hero__headline">
              <span className="line">
                <span>Designing for the</span>
              </span>
              <span className="line">
                <span>screen, the feed,</span>
              </span>
              <span className="line">
                <span>
                  and the <em>floor</em>.
                </span>
              </span>
            </h1>
            <div className="hero__support">
              <p className="hero__lede" data-hero-rest>
                I’m Nitin, a graphic and motion designer based in India. At FYNXT I turned fintech products
                into animated explainers, launch visuals, and expo graphics. My work also runs through Web3
                campaigns, travel brochures, game ads, and 3D product films.
              </p>
              <a className="seework" href="#work" data-hero-rest>
                <Roll>See the brands</Roll> <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
        <Cross style={{ left: 0, bottom: 28 }} />
        <Cross style={{ right: 0, bottom: 28 }} />
      </div>
      <div className="sheet-shade" aria-hidden="true" />
    </section>
  );
}
