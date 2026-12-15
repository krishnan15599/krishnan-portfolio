"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Counts up from 0 to `to` the first time it scrolls into view. */
export function Counter({
    to,
    prefix = "",
    suffix = "",
    duration = 1.8,
}: {
    to: number;
    prefix?: string;
    suffix?: string;
    duration?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    const value = useMotionValue(0);
    const text = useTransform(value, (v) => `${prefix}${Math.round(v)}${suffix}`);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(value, to, { duration, ease: EASE });
        return () => controls.stop();
    }, [inView, value, to, duration]);

    return (
        <span ref={ref}>
            <span className="sr-only">
                {prefix}
                {to}
                {suffix}
            </span>
            <motion.span aria-hidden>{text}</motion.span>
        </span>
    );
}
