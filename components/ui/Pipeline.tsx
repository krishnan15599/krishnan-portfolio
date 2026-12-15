"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

type Step = { icon: LucideIcon; label: string; sub: string };

/** Animated left-to-right flow diagram; only cycles while it is on screen. */
export function Pipeline({ title, steps }: { title: string; steps: Step[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { margin: "-15% 0px" });
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const timer = setInterval(() => setActive((a) => (a + 1) % steps.length), 1700);
        return () => clearInterval(timer);
    }, [inView, steps.length]);

    const progress = steps.length > 1 ? active / (steps.length - 1) : 1;

    return (
        <div ref={ref} className="relative isolate overflow-hidden rounded-3xl bg-ink p-6 text-paper sm:p-8">
            <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-white/60">{title}</span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    Live flow
                </span>
            </div>

            <div className="relative">
                {/* Connector track + animated progress (desktop) */}
                <div aria-hidden className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-white/10 sm:block" />
                <motion.div
                    aria-hidden
                    className="absolute left-[10%] top-6 hidden h-px w-[80%] origin-left bg-accent-light sm:block"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progress }}
                    transition={{ duration: 0.6, ease: EASE }}
                />
                {/* Vertical connector (mobile) */}
                <div aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-white/10 sm:hidden" />

                <ol className="relative grid gap-5 sm:grid-cols-5 sm:gap-3">
                    {steps.map((step, i) => {
                        const reached = i <= active;
                        const current = i === active;
                        return (
                            <li key={step.label} className="relative flex items-center gap-4 sm:flex-col sm:gap-3 sm:text-center">
                                <motion.div
                                    animate={{ scale: current ? 1.1 : 1 }}
                                    transition={{ duration: 0.4, ease: EASE }}
                                    className={cn(
                                        "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition-colors duration-500",
                                        reached
                                            ? "border-accent bg-accent text-white"
                                            : "border-white/10 bg-ink-2 text-white/55"
                                    )}
                                >
                                    <step.icon className="h-5 w-5" />
                                    {current && (
                                        <span className="absolute inset-0 animate-pulse-ring rounded-2xl border border-accent-light" />
                                    )}
                                </motion.div>
                                <div>
                                    <div className={cn("text-sm font-semibold transition-colors", current ? "text-white" : "text-white/80")}>
                                        {step.label}
                                    </div>
                                    <div className="mt-0.5 font-mono text-[11px] text-white/50 [overflow-wrap:anywhere]">{step.sub}</div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
