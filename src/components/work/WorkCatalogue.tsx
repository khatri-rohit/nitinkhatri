"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { replaceQuery, useInitialSearch } from "@/lib/hooks";
import { useSheets } from "@/lib/sheets";
import { Cover } from "./Cover";
import { DisciplineSheet } from "./DisciplineSheet";
import { Rail } from "./Rail";
import { TopButton } from "./TopButton";
import { Viewer } from "./Viewer";
import { count, flatten, isKind, viewFor, type Kind } from "./work";

/**
 * The Work page: the cover, one sheet per discipline, the rail and the viewer, with the
 * All / Stills / Motion switch kept in ?kind=. Deep links: ?d=05 lands on a discipline, ?c=travel on a
 * format, ?c=academy-7 on one piece. All seven discipline sheets are always rendered; the switch hides the empty ones and the pins
 * are rebuilt around them (see lib/sheets.tsx for why sheets are never added or removed).
 */
export function WorkCatalogue() {
  const sheets = useSheets();
  const search = useInitialSearch();
  const initialKind = useMemo<Kind>(() => {
    const k = new URLSearchParams(search).get("kind");
    return isKind(k) ? k : "all";
  }, [search]);
  const [chosen, setChosen] = useState<Kind | null>(null);
  // Arriving on a deep link shows the view it asks for (or All), so a switch left on Stills or Motion from an
  // earlier visit can't hide the target. Using the switch drops the link from the URL.
  const linked = useMemo(() => {
    const q = new URLSearchParams(search);
    return q.has("c") || q.has("d");
  }, [search]);
  const kind = linked ? initialKind : (chosen ?? initialKind);

  const view = useMemo(() => viewFor(kind), [kind]);
  const shown = useMemo(() => view.filter((x) => x.cats.length), [view]);
  const flat = useMemo(() => flatten(shown), [shown]);

  const [at, setAt] = useState<number | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [railOn, setRailOn] = useState(false);
  const [topOn, setTopOn] = useState(false);
  const scrollAfterSwitch = useRef(false);

  const choose = (k: Kind, fromRail = false) => {
    if (k === kind) return;
    scrollAfterSwitch.current = fromRail;
    setChosen(k);
    const q = new URLSearchParams();
    if (k !== "all") q.set("kind", k);
    replaceQuery(q);
  };

  // Running index: the discipline whose sheet holds the reading line is current; the rail shows only
  // inside the archive (after the cover, before the contact sheet).
  const spy = useCallback(() => {
    const root = sheets.root();
    if (!root) return;
    const line = window.innerHeight * 0.4;
    const discs = Array.from(root.querySelectorAll<HTMLElement>("[data-disc-sheets] > [data-sheet]:not([hidden]), [data-disc-sheets] > .pin-spacer > [data-sheet]:not([hidden])"));
    let cur: string | null = null;
    discs.forEach((el) => {
      if (el.getBoundingClientRect().top <= line) cur = el.id.slice(2);
    });
    const contact = root.querySelector<HTMLElement>("#contact");
    const on =
      discs.length > 0 &&
      discs[0].getBoundingClientRect().top < window.innerHeight * 0.5 &&
      (!contact || contact.getBoundingClientRect().top > window.innerHeight * 0.5);
    setCurrent(cur);
    setRailOn(on);
    // The floating ↑ shows from the first discipline sheet on, contact included.
    setTopOn(discs.length > 0 && discs[0].getBoundingClientRect().top < window.innerHeight * 0.5);
  }, [sheets]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          spy();
        });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [spy]);

  // The switch shows and hides whole sheets: re-pin around them before the browser paints.
  useLayoutEffect(() => {
    sheets.rebuild();
    if (scrollAfterSwitch.current) {
      scrollAfterSwitch.current = false;
      const first = sheets.root()?.querySelector<HTMLElement>("[data-disc-sheets] [data-sheet]:not([hidden])");
      if (first) sheets.scrollTo(first, true);
    }
  }, [kind, sheets]);

  // Deep links from the home page: ?d=02 lands on that discipline's sheet, ?c=travel on a format, ?c=academy-7 on a piece.
  useEffect(() => {
    const q = new URLSearchParams(search);
    const d = q.get("d");
    const id = d ? `d-${d}` : q.get("c");
    if (!id) return;
    return sheets.onReady(() => {
      let el: HTMLElement | null = null;
      try {
        el = sheets.root()?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? null;
      } catch {
        el = null;
      }
      if (el && !el.closest("[hidden]")) sheets.scrollTo(el, true);
    });
  }, [search, sheets]);

  // Where each discipline's pieces start in the viewer's flat list.
  const starts = view.map((_, i) => count(view.slice(0, i).flatMap((x) => x.cats)));

  return (
    <>
      <Cover view={view} kind={kind} onKind={(k) => choose(k)} />
      <div id="discs" data-disc-sheets="" tabIndex={-1}>
        {view.map((d, i) => (
          <DisciplineSheet
            key={d.k.n}
            d={d}
            z={i + 2}
            next={view.slice(i + 1).find((x) => x.cats.length)}
            firstIndex={starts[i]}
            onOpen={setAt}
          />
        ))}
      </div>
      <Rail shown={shown} current={current} on={railOn} kind={kind} onKind={(k) => choose(k, true)} />
      <TopButton on={topOn} />
      <Viewer items={flat} at={at} onStep={setAt} onClose={() => setAt(null)} />
    </>
  );
}
