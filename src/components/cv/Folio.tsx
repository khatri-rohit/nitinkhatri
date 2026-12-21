"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { Crosses, RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { useSheets } from "@/lib/sheets";
import { CV_FILE } from "@/content/site";
import s from "./Folio.module.css";

type DrawSignal = { cancelled: boolean; cancel?: () => void };

/**
 * The CV as press proofs on a light table: each Figma plate is drawn onto its own sheet of paper,
 * registration marks on the corners, then the original PDF for keeping. The count in the running
 * head is the number of plates that came off the file, not a guess.
 */
export function Folio() {
    const sheets = useSheets();
    const docRef = useRef<PDFDocumentProxy | null>(null);
    const [count, setCount] = useState(0);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let task: PDFDocumentLoadingTask | null = null;

        void (async () => {
            try {
                const pdfjs = await import("pdfjs-dist");
                pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
                task = pdfjs.getDocument({ url: CV_FILE });
                const doc = await task.promise;
                if (cancelled) {
                    await task.destroy();
                    return;
                }
                docRef.current = doc;
                setCount(doc.numPages);
            } catch {
                if (!cancelled) setFailed(true);
            }
        })();

        return () => {
            cancelled = true;
            docRef.current = null;
            void task?.destroy();
        };
    }, []);

    useEffect(() => {
        if (count) sheets.refresh();
    }, [count, sheets]);

    const draw = useCallback(
        async (n: number, canvas: HTMLCanvasElement, signal: DrawSignal) => {
            const doc = docRef.current;
            if (!doc || !signal || signal.cancelled) return;
            const page = await doc.getPage(n);
            if (signal.cancelled) return;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const cssWidth = Math.max(
                canvas.parentElement?.clientWidth || 0,
                280,
            );
            const base = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({
                scale: (cssWidth * dpr) / base.width,
            });
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            const task = page.render({ canvas, viewport });
            signal.cancel = () => task.cancel();
            try {
                await task.promise;
                page.cleanup();
            } catch (err) {
                if (
                    signal.cancelled ||
                    (err instanceof Error &&
                        err.name === "RenderingCancelledException")
                )
                    return;
                throw err;
            }
        },
        [],
    );

    const plates = count || (failed ? 1 : 2);

    return (
        <Sheet className={s.folio} z={1} labelledBy="cv-h">
            <RunningHead
                name="CV"
                fact={count ? `${count} plates` : undefined}
            />
            <header className={s.head}>
                <h1 id="cv-h" data-agent="cv-h">
                    The file they <em>keep.</em>
                </h1>
                <p className={s.lede}>
                    Nitin designs game and app ads, explains fintech products
                    through animation, and carries brand identities onto the
                    exhibition floor.
                </p>
                <a
                    className="copy"
                    href={CV_FILE}
                    download="Nitin_Khatri_CV.pdf"
                    type="application/pdf"
                >
                    Download PDF
                </a>
            </header>
            <ol className={s.table} aria-label="Curriculum vitae">
                {Array.from({ length: plates }, (_, i) => (
                    <li key={count ? i + 1 : `ph-${i}`}>
                        <Plate
                            n={i + 1}
                            total={count || plates}
                            ready={count > 0}
                            failed={failed}
                            draw={draw}
                        />
                    </li>
                ))}
            </ol>
        </Sheet>
    );
}

function Plate({
    n,
    total,
    ready,
    failed,
    draw,
}: {
    n: number;
    total: number;
    ready: boolean;
    failed: boolean;
    draw: (
        n: number,
        canvas: HTMLCanvasElement,
        signal: DrawSignal,
    ) => Promise<void>;
}) {
    const box = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sheets = useSheets();
    const [near, setNear] = useState(false);

    useEffect(() => {
        const el = box.current;
        if (!el || !ready) return;
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) setNear(true);
            },
            { rootMargin: "600px 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [ready]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !ready || !near) return;
        let signal: DrawSignal = { cancelled: false };
        let lastW = 0;
        let timer = 0;
        const paint = () => {
            const w = canvas.parentElement?.clientWidth ?? 0;
            if (lastW && Math.abs(w - lastW) < 8) return;
            lastW = w;
            signal.cancelled = true;
            signal.cancel?.();
            signal = { cancelled: false };
            void draw(n, canvas, signal).then(() => {
                if (!signal.cancelled) sheets.refresh();
            });
        };
        paint();
        const ro = new ResizeObserver(() => {
            window.clearTimeout(timer);
            timer = window.setTimeout(paint, 160);
        });
        ro.observe(canvas.parentElement ?? canvas);
        return () => {
            window.clearTimeout(timer);
            signal.cancelled = true;
            signal.cancel?.();
            ro.disconnect();
        };
    }, [draw, n, near, ready, sheets]);

    return (
        <figure ref={box} className={ready ? s.plate : `${s.plate} ${s.blank}`}>
            {ready ? (
                near ? (
                    <canvas
                        ref={canvasRef}
                        aria-label={`CV, plate ${n} of ${total}.`}
                    />
                ) : (
                    <div className={s.slot} aria-hidden="true" />
                )
            ) : (
                <>
                    <p className="mono">
                        {failed
                            ? "This plate never came off the press."
                            : "Pulling plates from the press."}
                    </p>
                    {failed && (
                        <a
                            className="cta"
                            href={CV_FILE}
                            download="Nitin_Khatri_CV.pdf"
                            type="application/pdf"
                        >
                            Download PDF
                        </a>
                    )}
                </>
            )}
            <Crosses />
            {ready && (
                <figcaption className="mono soft">
                    {n} / {total}
                </figcaption>
            )}
        </figure>
    );
}
