import Image from "next/image";
import { Cross } from "@/components/ui/primitives";

/**
 * First-visit overlay. Always rendered; CSS only shows it while <html> has `intro-play`
 * (set before paint by PRE_PAINT_SCRIPT). The timeline lives in HomeMotion.
 */
export function Intro() {
  return (
    <div className="intro">
      <Cross style={{ top: 22, left: 22 }} />
      <Cross style={{ top: 22, right: 22 }} />
      <Cross style={{ bottom: 22, left: 22 }} />
      <Cross style={{ bottom: 22, right: 22 }} />
      <button type="button" className="intro__skip">
        Skip intro
      </button>
      <div className="intro__mark" aria-hidden="true">
        <span className="intro__base">
          Nitin
          <br />
          Khatri
        </span>
        <span className="intro__ink">
          Nitin
          <br />
          Khatri
        </span>
      </div>
      <div className="intro__portrait" aria-hidden="true">
        <Image
          src="/assets/portrait-binary.webp"
          alt=""
          width={900}
          height={1110}
          sizes="(max-width: 860px) 44vw, 34vw"
          priority
        />
      </div>
      <div className="intro__foot" aria-hidden="true">
        <span>Pulling the run</span>
        <span>
          <b data-count>00</b> / 13
        </span>
      </div>
    </div>
  );
}
