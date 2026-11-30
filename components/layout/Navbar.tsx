"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Terminal, FileText } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const links = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Work", href: "/#work" },
    { name: "Skills", href: "/#skills" },
    { name: "Contact", href: "/#contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 160,
        damping: 26,
        restDelta: 0.001,
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Scroll progress bar */}
            <motion.div
                className="h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 origin-left"
                style={{ scaleX }}
            />

            <div className="px-4 pt-4">
                <nav
                    className={cn(
                        "max-w-6xl mx-auto flex items-center justify-between transition-all duration-300 rounded-2xl px-5",
                        isScrolled
                            ? "py-3 bg-[#0c1222]/85 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)]"
                            : "py-4 bg-transparent border border-transparent"
                    )}
                >
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                                <Terminal className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-lg font-bold tracking-tight text-white">
                                Krishnan<span className="text-cyan-400">.</span>
                            </span>
                        </Link>
                    </motion.div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {links.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                            >
                                <Link
                                    href={link.href}
                                    className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <motion.a
                            href="/Krishnan_K.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white glass-subtle hover:border-cyan-400/40 transition-all flex items-center gap-1.5"
                        >
                            <FileText className="w-3.5 h-3.5 text-cyan-400" />
                            Resume
                        </motion.a>
                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Link
                                href="/#contact"
                                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all"
                            >
                                Let&apos;s Talk
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden max-w-6xl mx-auto glass mt-2 rounded-2xl overflow-hidden"
                        >
                            <div className="flex flex-col p-4 gap-2">
                                {links.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="px-4 py-2.5 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="pt-2 mt-2 border-t border-white/10 flex gap-2">
                                    <a
                                        href="/Krishnan_K.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 py-2.5 rounded-xl glass-subtle text-center text-sm font-semibold text-white"
                                    >
                                        Resume
                                    </a>
                                    <Link
                                        href="/#contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-sm font-semibold text-white"
                                    >
                                        Let&apos;s Talk
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
