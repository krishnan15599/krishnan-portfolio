"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { lineUp, staggerParent } from "@/lib/motion";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
    index: string;
    label: string;
    /** Each entry renders as its own masked line. */
    lines: React.ReactNode[];
    description?: React.ReactNode;
    align?: "left" | "center";
    tone?: "light" | "dark";
    className?: string;
};

export function SectionHeading({
    index,
    label,
    lines,
    description,
    align = "left",
    tone = "light",
    className,
}: SectionHeadingProps) {
    const centered = align === "center";
    const dark = tone === "dark";

    return (
        <div className={cn("mb-14 md:mb-20", centered && "mx-auto text-center", className)}>
            <Reveal
                blur={false}
                y={12}
                className={cn(
                    "eyebrow mb-6 flex items-center gap-3",
                    centered && "justify-center",
                    dark && "text-white/60"
                )}
            >
                <span className={dark ? "text-accent-light" : "text-accent"}>{index}</span>
                <span className="h-px w-10 bg-current opacity-40" />
                <span>{label}</span>
            </Reveal>

            <motion.h2
                variants={staggerParent(0.09)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className={cn(
                    "text-balance font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl",
                    dark ? "text-paper" : "text-ink"
                )}
            >
                {lines.map((line, i) => (
                    <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pr-[0.12em]">
                        <motion.span variants={lineUp} className="block">
                            {line}
                        </motion.span>
                    </span>
                ))}
            </motion.h2>

            {description && (
                <Reveal delay={0.15}>
                    <p
                        className={cn(
                            "mt-6 max-w-2xl text-base leading-relaxed md:text-lg",
                            centered && "mx-auto",
                            dark ? "text-white/65" : "text-neutral-600"
                        )}
                    >
                        {description}
                    </p>
                </Reveal>
            )}
        </div>
    );
}
