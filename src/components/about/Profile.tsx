import { BinaryPortrait } from "@/components/binary/BinaryPortrait";
import { Crosses, RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CATS, CLIENTS, DISC, TOTAL_PIECES } from "@/content/site";
import s from "./Profile.module.css";

/**
 * 1 · Profile. Left: the binary portrait plate (registration marks on all four corners, the caption
 * below the bottom-left mark); the digits answer the cursor. Right: the poster title, a lede, a
 * supporting paragraph and the stats.
 */
export function Profile() {
    return (
        <Sheet className={`s-maker ${s.maker}`} z={1} labelledBy="about-h">
            <RunningHead name="Profile" />
            <figure className={s.portrait} data-agent="portrait">
                <BinaryPortrait
                    alt="Nitin Khatri, drawn in binary code"
                    src="/assets/portrait-binary.webp"
                    width={900}
                    height={1110}
                    grid="/assets/binary-grid.json"
                    position={[0.5, 0.18]}
                    sizes="(max-width: 860px) 100vw, 40vw"
                />
                <Crosses />
                {/* <figcaption className="mono">Self-portrait · binary</figcaption> */}
            </figure>
            <div className={s.text}>
                <h1 id="about-h" data-agent="about-h">
                    Making images since <em>childhood.</em>
                </h1>
                <div className={s.copy}>
                    <p className={s.lede}>
                        Nitin Khatri is a graphic and motion designer from
                        India. Social, print, brand, campaign, motion, 3D and
                        exhibition: seven disciplines, practised as one.
                    </p>
                    <p className={s.lede}>
                        Today he is Design Marketing Specialist at FYNXT,
                        turning fintech products into film, feed and floor
                        space. Alone FX is his own studio for branding and
                        motion.
                    </p>
                </div>
                <div className={s.stats}>
                    <div>
                        <b>{DISC.length}</b>
                        <span className="mono soft">Disciplines</span>
                    </div>
                    <div>
                        <b>{CATS.length}</b>
                        <span className="mono soft">Formats</span>
                    </div>
                    <div>
                        <b>{CLIENTS.length}</b>
                        <span className="mono soft">Brands</span>
                    </div>
                    <div>
                        <b>{TOTAL_PIECES}</b>
                        <span className="mono soft">Pieces</span>
                    </div>
                </div>
            </div>
        </Sheet>
    );
}
