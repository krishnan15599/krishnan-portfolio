"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE, fadeUp, staggerParent } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
    delay?: number;
    y?: number;
    blur?: boolean;
};

/** Fades + lifts its content into view once, when scrolled into the viewport. */
export function Reveal({ delay = 0, y = 24, blur = true, children, ...rest }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.85, ease: EASE, delay }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

type StaggerProps = HTMLMotionProps<"div"> & {
    stagger?: number;
    delay?: number;
};

/** Parent that staggers any <StaggerItem> children as they enter the viewport. */
export function Stagger({ stagger = 0.08, delay = 0, children, ...rest }: StaggerProps) {
    return (
        <motion.div
            variants={staggerParent(stagger, delay)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({ children, variants = fadeUp, ...rest }: HTMLMotionProps<"div">) {
    return (
        <motion.div variants={variants} {...rest}>
            {children}
        </motion.div>
    );
}
