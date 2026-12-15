"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE, SPRING } from "@/lib/motion";
import { resumeProfile } from "@/lib/resume-data";
import { Magnetic } from "@/components/ui/Magnetic";

const links = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
];

export function Navbar() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    const [activeId, setActiveId] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);

    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

    // Hide on scroll down, reveal on scroll up.
    useMotionValueEvent(scrollY, "change", (y) => {
        const previous = scrollY.getPrevious() ?? 0;
        setScrolled(y > 16);
        setHidden(y > previous && y > 480);
    });

    // Scroll-spy: highlight the section crossing the middle of the viewport.
    useEffect(() => {
        if (!isHome) return;
        const ids = ["top", ...links.map((l) => l.id)];
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id === "top" ? null : entry.target.id);
                    }
                }
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [isHome]);

    // Lock page scroll and enable Escape while the mobile menu is open.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const current = isHome ? activeId : null;
    const close = () => setOpen(false);

    return (
        <header className="no-print fixed inset-x-0 top-0 z-50">
            <motion.div
                aria-hidden
                className="absolute inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
                style={{ scaleX: progress }}
            />

            <motion.div
                animate={{ y: hidden && !open ? "-120%" : "0%" }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative z-50 px-3 pt-3 sm:px-5 sm:pt-4"
            >
                <nav
                    aria-label="Primary"
                    className={cn(
                        "mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
                        scrolled || open
                            ? "border-line/90 bg-paper/80 shadow-[0_16px_40px_-20px_rgba(14,14,16,0.25)] backdrop-blur-xl"
                            : "border-transparent bg-transparent"
                    )}
                >
                    <Link
                        href="/"
                        onClick={close}
                        className="group flex items-center gap-2.5 rounded-full pr-3"
                        aria-label="Krishnan K, home"
                    >
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-display text-sm font-bold text-paper transition-transform duration-500 ease-out-expo group-hover:rotate-[-12deg] group-hover:bg-accent">
                            KK
                        </span>
                        <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">
                            Krishnan K
                        </span>
                    </Link>

                    <ul className="hidden items-center gap-0.5 md:flex">
                        {links.map((link) => {
                            const isActive = current === link.id;
                            return (
                                <li key={link.id}>
                                    <Link
                                        href={`/#${link.id}`}
                                        aria-current={isActive ? "location" : undefined}
                                        className={cn(
                                            "relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                                            isActive
                                                ? "text-paper"
                                                : "text-neutral-600 hover:bg-black/[0.04] hover:text-ink"
                                        )}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-active"
                                                transition={SPRING}
                                                className="absolute inset-0 -z-10 rounded-full bg-ink"
                                            />
                                        )}
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="hidden items-center gap-2 md:flex">
                        <Link
                            href="/resume"
                            className="rounded-full px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-ink"
                        >
                            Resume
                        </Link>
                        <Magnetic strength={0.25}>
                            <Link href="/#contact" className="btn btn-primary group h-10 px-5">
                                Let&apos;s talk
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                        </Magnetic>
                    </div>

                    {/* Animated hamburger */}
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-paper md:hidden"
                    >
                        <motion.span
                            animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="absolute h-[1.5px] w-4 rounded-full bg-current"
                        />
                        <motion.span
                            animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="absolute h-[1.5px] w-4 rounded-full bg-current"
                        />
                    </button>
                </nav>
            </motion.div>

            {/* Mobile full-screen menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
                        animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
                        exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="fixed inset-0 z-40 flex flex-col bg-paper px-6 pb-10 pt-28 md:hidden"
                    >
                        <motion.ul
                            initial="hidden"
                            animate="show"
                            variants={{
                                hidden: {},
                                show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
                            }}
                        >
                            {links.map((link, i) => (
                                <motion.li
                                    key={link.id}
                                    variants={{
                                        hidden: { opacity: 0, y: 28 },
                                        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                                    }}
                                    className="border-b border-line"
                                >
                                    <Link
                                        href={`/#${link.id}`}
                                        onClick={close}
                                        className="flex items-baseline gap-4 py-4 font-display text-4xl font-semibold tracking-tight"
                                    >
                                        <span className="font-mono text-xs text-accent">0{i + 1}</span>
                                        {link.label}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.5, ease: EASE } }}
                            className="mt-auto space-y-4"
                        >
                            <div className="flex gap-3">
                                <Link href="/resume" onClick={close} className="btn btn-outline flex-1">
                                    Resume
                                </Link>
                                <Link href="/#contact" onClick={close} className="btn btn-primary flex-1">
                                    Let&apos;s talk
                                </Link>
                            </div>
                            <div className="flex items-center justify-center gap-6 text-sm text-neutral-600">
                                <a
                                    href={resumeProfile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 hover:text-ink"
                                >
                                    <Github className="h-4 w-4" /> GitHub
                                </a>
                                <a
                                    href={resumeProfile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 hover:text-ink"
                                >
                                    <Linkedin className="h-4 w-4" /> LinkedIn
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
