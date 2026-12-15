"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
    animate,
    AnimatePresence,
    motion,
    useInView,
    useReducedMotion,
    type AnimationPlaybackControls,
    type PanInfo,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Pause, Play } from "lucide-react";
import type { Shot } from "@/lib/projects-data";
import { cn } from "@/lib/utils";
import { EASE, SLIDE_EASE, slideVariants } from "@/lib/motion";

const AUTOPLAY_MS = 5000;
const SWIPE_POWER = 6000;
const SWIPE_DISTANCE = 110;
const STAGE_SIZES = "(min-width: 1152px) 1000px, 94vw";

const pad = (n: number) => String(n).padStart(2, "0");

type ShotCarouselProps = {
    shots: Shot[];
    url: string;
    label: string;
    /** Open the full-size viewer at this index. */
    onOpen?: (index: number) => void;
    /** Pause autoplay from outside (e.g. while a lightbox is open). */
    suspended?: boolean;
    className?: string;
};

/**
 * Slide-wise screenshot gallery: direction-aware push transitions, swipe/drag,
 * arrow keys, thumbnails and an autoplay timer that pauses on hover, focus,
 * off-screen, or when the visitor prefers reduced motion.
 */
export function ShotCarousel({ shots, url, label, onOpen, suspended = false, className }: ShotCarouselProps) {
    const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
    const [userPaused, setUserPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focusWithin, setFocusWithin] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const stripRef = useRef<HTMLDivElement>(null);
    const draggedRef = useRef(false);
    const timerBarRef = useRef<HTMLSpanElement>(null);
    const timerRef = useRef<AnimationPlaybackControls | null>(null);
    const runningRef = useRef(false);

    const inView = useInView(rootRef, { amount: 0.35 });
    const reduceMotion = useReducedMotion();
    const count = shots.length;
    const shot = shots[index];

    const paginate = useCallback(
        (dir: number) => setSlide(([current]) => [(current + dir + count) % count, dir]),
        [count]
    );

    const goTo = useCallback(
        (target: number) =>
            setSlide(([current, dir]) => (target === current ? [current, dir] : [target, target > current ? 1 : -1])),
        []
    );

    const running = !reduceMotion && !userPaused && !hovered && !focusWithin && !suspended && inView && count > 1;

    // Autoplay timer: a pausable animation of the progress bar; the slide advances when it completes.
    useEffect(() => {
        runningRef.current = running;
        const timer = timerRef.current;
        if (!timer) return;
        if (running) timer.play();
        else timer.pause();
    }, [running]);

    useEffect(() => {
        const bar = timerBarRef.current;
        if (!bar || count < 2 || reduceMotion) return;
        let cancelled = false;
        const timer = animate(bar, { scaleX: [0, 1] }, { duration: AUTOPLAY_MS / 1000, ease: "linear" });
        if (!runningRef.current) timer.pause();
        timer.then(() => {
            if (!cancelled) paginate(1);
        });
        timerRef.current = timer;
        return () => {
            cancelled = true;
            timer.stop();
            if (timerRef.current === timer) timerRef.current = null;
        };
    }, [index, count, reduceMotion, paginate]);

    // Keep the active thumbnail centred in the strip (without scrolling the page).
    useEffect(() => {
        const strip = stripRef.current;
        const thumb = strip?.children[index] as HTMLElement | undefined;
        if (!strip || !thumb) return;
        strip.scrollTo({
            left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
            behavior: reduceMotion ? "auto" : "smooth",
        });
    }, [index, reduceMotion]);

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            paginate(1);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            paginate(-1);
        }
    };

    const onDragEnd = (_: unknown, info: PanInfo) => {
        const power = Math.abs(info.offset.x) * info.velocity.x;
        if (power < -SWIPE_POWER || info.offset.x < -SWIPE_DISTANCE) paginate(1);
        else if (power > SWIPE_POWER || info.offset.x > SWIPE_DISTANCE) paginate(-1);
        // The click that follows a drag must not open the viewer.
        window.setTimeout(() => {
            draggedRef.current = false;
        }, 60);
    };

    const neighbours = count > 1 ? [(index + 1) % count, (index - 1 + count) % count] : [];

    return (
        <div
            ref={rootRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={label}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocusWithin(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false);
            }}
            className={cn("min-w-0", className)}
        >
            {/* Stage */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141417] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)]">
                <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <div className="mx-3 hidden min-w-0 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-center font-mono text-[10.5px] text-white/50 sm:block">
                        {url}
                    </div>
                    <span className="ml-auto font-mono text-[10.5px] tabular-nums text-white/40 sm:ml-0">
                        {pad(index + 1)}/{pad(count)}
                    </span>
                </div>

                <div className="group/stage relative isolate aspect-[16/10] overflow-hidden bg-ink">
                    {/* Warm the neighbouring slides so a transition never reveals an empty frame. */}
                    {neighbours.map((i) => (
                        <Image
                            key={`pre-${shots[i].src}`}
                            src={shots[i].src}
                            alt=""
                            aria-hidden
                            fill
                            sizes={STAGE_SIZES}
                            className="pointer-events-none -z-10 object-cover object-top opacity-0"
                        />
                    ))}

                    <AnimatePresence initial={false} custom={direction}>
                        <motion.button
                            key={index}
                            type="button"
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.75, ease: SLIDE_EASE }}
                            drag={count > 1 ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.18}
                            onDragStart={() => {
                                draggedRef.current = true;
                            }}
                            onDragEnd={onDragEnd}
                            onClick={() => {
                                if (!draggedRef.current) onOpen?.(index);
                            }}
                            aria-label={`View full size: ${shot.caption}`}
                            className="absolute inset-0 block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
                        >
                            <Image
                                src={shot.src}
                                alt={shot.alt}
                                fill
                                draggable={false}
                                sizes={STAGE_SIZES}
                                className={cn(
                                    "pointer-events-none select-none object-cover",
                                    shot.position === "center" ? "object-center" : "object-top"
                                )}
                            />
                        </motion.button>
                    </AnimatePresence>

                    <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover/stage:opacity-100">
                        <Expand className="h-3.5 w-3.5" /> Click to enlarge
                    </span>

                    {count > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={() => paginate(-1)}
                                aria-label="Previous screen"
                                className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition-all duration-300 hover:scale-105 focus-visible:opacity-100 sm:left-4 sm:grid sm:h-11 sm:w-11 lg:-translate-x-2 lg:opacity-0 lg:group-hover/stage:translate-x-0 lg:group-hover/stage:opacity-100"
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => paginate(1)}
                                aria-label="Next screen"
                                className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition-all duration-300 hover:scale-105 focus-visible:opacity-100 sm:right-4 sm:grid sm:h-11 sm:w-11 lg:translate-x-2 lg:opacity-0 lg:group-hover/stage:translate-x-0 lg:group-hover/stage:opacity-100"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>

                            {/* Autoplay timer */}
                            <span aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-white/10 motion-reduce:hidden">
                                <span
                                    ref={timerBarRef}
                                    style={{ transform: "scaleX(0)" }}
                                    className="block h-full origin-left bg-accent-light"
                                />
                            </span>
                        </>
                    )}
                </div>
            </div>

            {/* Caption + controls */}
            <div className="mt-5 flex items-start justify-between gap-6">
                <div className="min-w-0" aria-live={running ? "off" : "polite"} aria-atomic="true">
                    <span className="sr-only">
                        Screen {index + 1} of {count}:{" "}
                    </span>
                    <div aria-hidden className="font-mono text-xs tabular-nums text-white/45">
                        <span className="text-accent-light">{pad(index + 1)}</span> / {pad(count)}
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="mt-1.5 text-lg font-medium leading-snug text-white sm:text-xl"
                        >
                            {shot.caption}
                        </motion.p>
                    </AnimatePresence>
                </div>

                {count > 1 && (
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setUserPaused((p) => !p)}
                            aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
                            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-ink motion-reduce:hidden"
                        >
                            {userPaused ? <Play className="ml-0.5 h-4 w-4" /> : <Pause className="h-4 w-4" />}
                        </button>
                        <button
                            type="button"
                            onClick={() => paginate(-1)}
                            aria-label="Previous screen"
                            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-ink"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => paginate(1)}
                            aria-label="Next screen"
                            className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-accent-light"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </div>

            {/* Thumbnails */}
            {count > 1 && (
                <motion.div
                    ref={stripRef}
                    layoutScroll
                    className="no-scrollbar relative -mx-1 mt-6 flex gap-3 overflow-x-auto px-1 py-1"
                >
                    {shots.map((s, i) => {
                        const active = i === index;
                        return (
                            <button
                                key={s.src}
                                type="button"
                                onClick={() => goTo(i)}
                                aria-label={`Show screen ${i + 1}: ${s.caption}`}
                                aria-current={active ? "true" : undefined}
                                className={cn(
                                    "relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg bg-ink transition-[opacity,transform] duration-500 ease-out-expo sm:w-36",
                                    active ? "opacity-100" : "opacity-45 hover:-translate-y-0.5 hover:opacity-90"
                                )}
                            >
                                <Image
                                    src={s.src}
                                    alt=""
                                    fill
                                    sizes="144px"
                                    className={cn("object-cover", s.position === "center" ? "object-center" : "object-top")}
                                />
                                {active && (
                                    <motion.span
                                        layoutId={`thumb-ring-${label}`}
                                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                        className="absolute inset-0 rounded-lg ring-2 ring-inset ring-accent-light"
                                    />
                                )}
                            </button>
                        );
                    })}
                </motion.div>
            )}
        </div>
    );
}
