"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type AutoplayVideoProps = {
    src: string;
    poster: string;
    /** Accessible description; only announced when `controls` is on. */
    label: string;
    /** Show a play/pause pill with a progress bar. */
    controls?: boolean;
    className?: string;
};

type NetworkInformationLike = { saveData?: boolean };

/**
 * A muted, looping walkthrough that only plays while it is on screen.
 * Respects reduced motion and data saver (the poster is shown instead,
 * and with `controls` the visitor can still start it).
 */
export function AutoplayVideo({ src, poster, label, controls = false, className }: AutoplayVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const barRef = useRef<HTMLSpanElement>(null);
    const reduceMotion = useReducedMotion();
    const [inView, setInView] = useState(false);
    const [playing, setPlaying] = useState(false);
    // null = automatic; true/false = the visitor pressed play/pause.
    const [userChoice, setUserChoice] = useState<boolean | null>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
            threshold: 0.35,
        });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
        const autoplay = !reduceMotion && !connection?.saveData;
        video.muted = true;
        if (inView && (userChoice ?? autoplay)) {
            video.play().catch(() => setPlaying(false));
        } else {
            video.pause();
        }
    }, [inView, userChoice, reduceMotion]);

    // Drive the progress bar from the video clock without re-rendering.
    useEffect(() => {
        if (!controls || !playing) return;
        let frame = 0;
        const tick = () => {
            const video = videoRef.current;
            if (video && barRef.current && video.duration) {
                barRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [controls, playing]);

    return (
        <div className={cn("absolute inset-0", className)}>
            <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="none"
                poster={poster}
                aria-hidden={controls ? undefined : true}
                aria-label={controls ? label : undefined}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="h-full w-full object-cover object-top"
            >
                <source src={src} type="video/mp4" />
            </video>

            {controls && (
                <div className="absolute bottom-3 right-3 flex items-center gap-3 rounded-full bg-ink/80 py-1.5 pl-1.5 pr-4 text-white shadow-lg backdrop-blur-md sm:bottom-5 sm:right-5">
                    <button
                        type="button"
                        onClick={() => setUserChoice(!playing)}
                        aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
                        className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition-transform duration-300 hover:scale-105 active:scale-95"
                    >
                        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                    </button>
                    <span className="text-xs font-medium">Product walkthrough</span>
                    <span aria-hidden className="hidden h-1 w-20 overflow-hidden rounded-full bg-white/20 sm:block">
                        <span
                            ref={barRef}
                            style={{ transform: "scaleX(0)" }}
                            className="block h-full origin-left rounded-full bg-accent-light"
                        />
                    </span>
                </div>
            )}
        </div>
    );
}

/** Tiny "recording" chip for the browser-frame address bar. */
export function VideoBadge({ label = "Walkthrough" }: { label?: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] font-medium text-white">
            <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent-light opacity-75" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent-light" />
            </span>
            {label}
        </span>
    );
}
