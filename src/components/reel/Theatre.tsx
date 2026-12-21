"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sheet } from "@/components/sheet/Sheet";
import { REEL_POSTER, REEL_SECONDS } from "@/content/site";
import s from "./Theatre.module.css";

const two = (n: number) => String(Math.floor(n)).padStart(2, "0");
const clock = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    return `${two(sec / 60)}:${two(sec % 60)}`;
};

type FsEl = HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
};
type FsVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/**
 * The Reel page: a screening room. The film sits letterboxed on night; sound is on. Nothing plays
 * until the visitor asks, because a sixteen-minute reel is a sitting, not a loop. Reduced motion
 * changes nothing here — there is no autoplay to refuse.
 */
export function Theatre({ src }: { src: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const tcRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const scrubRef = useRef<HTMLInputElement>(null);
    const inView = useRef(true);
    const scrubbing = useRef(false);
    const waitingRef = useRef(false);

    const [on, setOn] = useState(false);
    const [started, setStarted] = useState(false);
    const [muted, setMuted] = useState(false);
    const [waiting, setWaiting] = useState(false);
    const [wide, setWide] = useState(false);
    const [failed, setFailed] = useState(false);
    const [dur, setDur] = useState(REEL_SECONDS);

    const setBusy = (next: boolean) => {
        waitingRef.current = next;
        setWaiting(next);
    };

    const play = useCallback(async () => {
        const video = videoRef.current;
        if (!video || waitingRef.current) return;
        if (video.ended) video.currentTime = 0;
        video.muted = muted;
        setBusy(true);
        try {
            await video.play();
            setOn(true);
            setStarted(true);
        } catch {
            setOn(false);
        } finally {
            setBusy(false);
        }
    }, [muted]);

    const pause = useCallback(() => {
        videoRef.current?.pause();
        setOn(false);
    }, []);

    const toggle = useCallback(() => {
        if (waitingRef.current) return;
        if (on) pause();
        else void play();
    }, [on, pause, play]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const paint = () => {
            const sec = video.currentTime;
            const length =
                Number.isFinite(video.duration) && video.duration > 0
                    ? video.duration
                    : dur;
            if (tcRef.current)
                tcRef.current.textContent = `${clock(sec)} / ${clock(length)}`;
            if (barRef.current && length)
                barRef.current.style.transform = `scaleX(${sec / length})`;
            if (scrubRef.current && !scrubbing.current)
                scrubRef.current.value = String(sec);
        };
        const onMeta = () => {
            if (Number.isFinite(video.duration) && video.duration > 0) {
                setDur(video.duration);
                if (scrubRef.current)
                    scrubRef.current.max = String(video.duration);
            }
        };
        const onWait = () => setBusy(true);
        const onReady = () => setBusy(false);
        const onEnd = () => setOn(false);
        const onFail = () => setFailed(true);
        video.addEventListener("timeupdate", paint);
        video.addEventListener("durationchange", onMeta);
        video.addEventListener("waiting", onWait);
        video.addEventListener("playing", onReady);
        video.addEventListener("ended", onEnd);
        video.addEventListener("error", onFail);
        return () => {
            video.removeEventListener("timeupdate", paint);
            video.removeEventListener("durationchange", onMeta);
            video.removeEventListener("waiting", onWait);
            video.removeEventListener("playing", onReady);
            video.removeEventListener("ended", onEnd);
            video.removeEventListener("error", onFail);
        };
    }, [dur]);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        const io = new IntersectionObserver(
            ([e]) => {
                inView.current = e.isIntersecting;
            },
            { threshold: 0.35 },
        );
        io.observe(stage);
        return () => io.disconnect();
    }, []);

    const toggleWide = useCallback(async () => {
        const stage = stageRef.current as FsEl | null;
        const video = videoRef.current as FsVideo | null;
        if (!stage) return;
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
                return;
            }
            if (typeof stage.requestFullscreen === "function") {
                await stage.requestFullscreen();
                return;
            }
            if (stage.webkitRequestFullscreen) {
                await stage.webkitRequestFullscreen();
                return;
            }
        } catch {
            /* iOS Safari: element fullscreen is missing or throws. */
        }
        video?.webkitEnterFullscreen?.();
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (failed) return;
            if (e.target instanceof HTMLElement) {
                if (
                    e.target.closest(
                        "a, button, input, textarea, select, [contenteditable]",
                    )
                )
                    return;
            }
            if (!inView.current && !started) return;
            if (e.code === "Space" || e.key === "k" || e.key === "K") {
                if (!inView.current) return;
                e.preventDefault();
                toggle();
            } else if (e.key === "m" || e.key === "M") {
                const next = !muted;
                setMuted(next);
                if (videoRef.current) videoRef.current.muted = next;
            } else if (e.key === "f" || e.key === "F") {
                void toggleWide();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [failed, muted, started, toggle, toggleWide]);

    useEffect(() => {
        const onFs = () => setWide(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", onFs);
        return () => document.removeEventListener("fullscreenchange", onFs);
    }, []);

    function seek(value: number) {
        const video = videoRef.current;
        if (!video) return;
        video.currentTime = value;
        if (tcRef.current)
            tcRef.current.textContent = `${clock(value)} / ${clock(dur)}`;
        if (barRef.current && dur)
            barRef.current.style.transform = `scaleX(${value / dur})`;
    }

    const label = on ? "Pause reel" : "Play reel";

    return (
        <Sheet className={s.theatre} z={1} labelledBy="reel-h">
            <div
                className={s.stage}
                ref={stageRef}
                data-live={on ? "true" : "false"}
                data-started={started ? "true" : "false"}
                aria-busy={waiting}
            >
                <video
                    ref={videoRef}
                    className={s.film}
                    src={src}
                    poster={REEL_POSTER}
                    playsInline
                    preload="auto"
                    controlsList="nodownload noplaybackrate"
                    aria-label="Motion reel"
                    onClick={toggle}
                />
                <div className={s.card}>
                    <p className={`${s.kicker} mono`}>
                        {failed
                            ? "The film didn’t load."
                            : `Reel · ${clock(dur)} · sound on`}
                    </p>
                    <h1 id="reel-h" data-agent="reel-h">
                        Reel
                    </h1>
                    <p className={s.lede}>
                        {failed
                            ? "Try again on a stronger connection."
                            : "The motion, with sound."}
                    </p>
                    {!failed && (
                        <button
                            type="button"
                            className={s.play}
                            aria-label={label}
                            onClick={toggle}
                            disabled={waiting}
                        >
                            {on ? "❚❚" : "▶"}
                        </button>
                    )}
                </div>
                {!failed && (
                    <div className={s.hud}>
                        <span className="mono" ref={tcRef}>
                            {clock(0)} / {clock(dur)}
                        </span>
                        <input
                            ref={scrubRef}
                            className={s.scrub}
                            type="range"
                            min={0}
                            max={dur || 1}
                            step={0.1}
                            defaultValue={0}
                            aria-label="Time"
                            onPointerDown={() => {
                                scrubbing.current = true;
                            }}
                            onPointerUp={() => {
                                scrubbing.current = false;
                            }}
                            onPointerCancel={() => {
                                scrubbing.current = false;
                            }}
                            onChange={(e) => seek(Number(e.target.value))}
                        />
                        <button
                            type="button"
                            className={s.round}
                            aria-label={muted ? "Unmute" : "Mute"}
                            aria-pressed={muted}
                            onClick={() => {
                                const next = !muted;
                                setMuted(next);
                                if (videoRef.current)
                                    videoRef.current.muted = next;
                            }}
                        >
                            {muted ? "×" : "♪"}
                        </button>
                        <button
                            type="button"
                            className={s.round}
                            aria-label={
                                wide ? "Exit full screen" : "Full screen"
                            }
                            onClick={() => void toggleWide()}
                        >
                            {wide ? "↘" : "↗"}
                        </button>
                        <button
                            type="button"
                            className={s.round}
                            aria-label={label}
                            onClick={toggle}
                        >
                            {on ? "❚❚" : "▶"}
                        </button>
                    </div>
                )}
                <div className={s.bar} ref={barRef} />
            </div>
        </Sheet>
    );
}
