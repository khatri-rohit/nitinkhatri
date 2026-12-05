import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { TOOLS } from "@/content/site";
import { TOOL_ICONS } from "@/content/tool-icons";
import s from "./Toolkit.module.css";

/** A tool's brand icon (static, trusted SVG from content/tool-icons.ts). */
function ToolIcon({ name }: { name: string }) {
  const icon = TOOL_ICONS[name];
  if (!icon) return null;
  const [w, h, body] = icon;
  return <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: body }} />;
}

/**
 * 3 · Toolkit: H2 "Tools change. The eye doesn't." and 4×2 cards: a use label, the brand icon, the
 * tool name and square discipline tags.
 */
export function Toolkit({ z }: { z: number }) {
  return (
    <Sheet className={`s-tools ${s.tools}`} z={z} labelledBy="tools-h">
      <RunningHead name="Toolkit" fact={`${TOOLS.length} tools`} />
      <div className={s.head}>
        <h2 id="tools-h">
          Tools change.
          <br />
          The <em>eye</em> doesn’t.
        </h2>
        <p>The software, and the disciplines each one serves.</p>
      </div>
      <div className={s.table}>
        {TOOLS.map((t) => (
          <div key={t.name} className={s.el}>
            <div className={`${s.el__n} mono`}>
              <span>{t.use}</span>
            </div>
            <div className={s.el__icon}>
              <ToolIcon name={t.name} />
            </div>
            <div>
              <div className={s.el__name}>{t.name}</div>
              <div className={s.el__crafts}>
                {t.disciplines.map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
