"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowDown,
    Mail,
    Github,
    Linkedin,
    ExternalLink,
    FileText,
    Sparkles,
    Layers,
    Radio,
    Cpu,
} from "lucide-react";

const rotatingRoles = [
    "Angular 19 & RxJS Architect",
    "React 19 & TypeScript Engineer",
    "Real-Time WebRTC & Socket.IO",
    "Full-Stack Node.js & PostgreSQL",
];

const highlights = [
    { icon: Layers, label: "Experience", value: "3+ Years" },
    { icon: Cpu, label: "MsgKart Ecosystem", value: "4 Production Apps" },
    { icon: Radio, label: "Real-Time Stack", value: "WebRTC · Socket.IO" },
];

export function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-grid-pattern">
            {/* Animated Aurora Glows */}
            <div className="absolute top-16 left-1/4 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none animate-aurora" />
            <div className="absolute bottom-16 right-1/4 w-[460px] h-[460px] bg-indigo-600/12 rounded-full blur-[140px] pointer-events-none animate-aurora-delayed" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] bg-emerald-500/[0.04] rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 w-full text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                >
                    {/* Status Pill */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 }}
                        className="mb-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-subtle border border-emerald-500/25 shadow-lg shadow-emerald-500/5"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                        </span>
                        <span className="text-xs font-mono uppercase tracking-widest text-slate-300">
                            Bengaluru, India · Open to Software Engineering Roles
                        </span>
                    </motion.div>

                    {/* Name & Kinetic Role */}
                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-5xl sm:text-7xl md:text-8xl font-black mb-5 tracking-tight leading-[1.05]"
                    >
                        I&apos;m <span className="text-gradient">Krishnan K</span>
                    </motion.h1>

                    <div className="h-10 md:h-12 flex items-center justify-center mb-6 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={rotatingRoles[roleIndex]}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -18 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="inline-flex items-center gap-2 text-lg sm:text-2xl font-semibold text-gradient-accent"
                            >
                                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                                <span>{rotatingRoles[roleIndex]}</span>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.32, duration: 0.6 }}
                        className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed"
                    >
                        Software Engineer with <span className="text-white font-semibold">3+ years</span> of total experience (including <span className="text-white font-semibold">2 years</span> at{" "}
                        <span className="text-white font-semibold">MsgKart</span>) building enterprise SaaS &amp; omnichannel CRM platforms across{" "}
                        <span className="text-cyan-300 font-medium">WhatsApp, RCS, SMS, Email &amp; Voice</span>, plus full-stack multi-tenant systems with{" "}
                        <span className="text-indigo-300 font-medium">Node.js, Express, PostgreSQL &amp; Socket.IO</span>.
                    </motion.p>

                    {/* Primary CTA Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.42, duration: 0.6 }}
                        className="flex flex-wrap items-center justify-center gap-4 mb-14"
                    >
                        <motion.a
                            href="#work"
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold flex items-center gap-2 shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all"
                        >
                            Explore Projects
                            <ExternalLink className="w-4 h-4" />
                        </motion.a>

                        <motion.a
                            href="/Krishnan_K.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-7 py-3.5 rounded-2xl glass font-bold text-slate-100 flex items-center gap-2 hover:border-cyan-400/40 transition-all"
                        >
                            <FileText className="w-4 h-4 text-cyan-400" />
                            View Resume
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-6 py-3.5 rounded-2xl glass-subtle font-semibold text-slate-300 hover:text-white flex items-center gap-2 transition-all"
                        >
                            <Mail className="w-4 h-4 text-indigo-400" />
                            Contact
                        </motion.a>

                        <div className="flex items-center gap-2 pl-1">
                            <motion.a
                                href="https://github.com/krishnan15599"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3.5 rounded-2xl glass-subtle text-slate-400 hover:text-white hover:border-white/25 transition-all"
                            >
                                <Github className="w-4 h-4" />
                            </motion.a>
                            <motion.a
                                href="https://www.linkedin.com/in/krishnan-k-a2bb4a17b/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3.5 rounded-2xl glass-subtle text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
                            >
                                <Linkedin className="w-4 h-4" />
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Highlight Metrics Strip */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl"
                    >
                        {highlights.map((item, idx) => (
                            <motion.div
                                key={item.label}
                                whileHover={{ y: -4, borderColor: "rgba(34, 211, 238, 0.35)" }}
                                transition={{ delay: idx * 0.05 }}
                                className="p-4 rounded-2xl glass-subtle flex items-center gap-3.5 text-left transition-colors"
                            >
                                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">{item.value}</div>
                                    <div className="text-xs text-slate-400 font-mono">{item.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.a
                    href="#about"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="mt-14 inline-flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors uppercase text-[10px] font-mono tracking-[0.3em]"
                >
                    <span>Scroll</span>
                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    >
                        <ArrowDown className="w-4 h-4" />
                    </motion.div>
                </motion.a>
            </div>
        </section>
    );
}
