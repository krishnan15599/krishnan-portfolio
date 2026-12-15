import type { Variants } from "framer-motion";

/** Signature easing used across the site (expo-out). */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;

export const staggerParent = (stagger = 0.08, delay = 0): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export const popIn: Variants = {
    hidden: { opacity: 0, y: 8, scale: 0.94 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
};

/** Line-mask reveal: the line slides up from behind an overflow-hidden wrapper. */
export const lineUp: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

/** Matches the walkthrough videos: a quartic in-out push. */
export const SLIDE_EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Direction-aware "push" slide: the incoming screen slides over the outgoing
 * one, which drifts back, shrinks and dims. Pass the direction (1 | -1) as `custom`.
 */
export const slideVariants: Variants = {
    enter: (dir: number) => ({
        x: dir >= 0 ? "100%" : "-100%",
        scale: 1,
        opacity: 1,
        zIndex: 2,
        filter: "brightness(1)",
    }),
    center: { x: "0%", scale: 1, opacity: 1, zIndex: 2, filter: "brightness(1)" },
    exit: (dir: number) => ({
        x: dir >= 0 ? "-28%" : "28%",
        scale: 0.94,
        opacity: 0.4,
        zIndex: 1,
        filter: "brightness(0.55)",
    }),
};
