"use client";

import { motion } from "framer-motion";
import {
    ExternalLink,
    Github,
    Sparkles,
    ArrowRight,
    Truck,
    ScanBarcode,
    MessageSquare,
    BellRing,
    Shield,
    Database,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const deliveryFlowSteps = [
    { icon: Database, label: "FreshKart API", sub: "/api/integrations/orders" },
    { icon: ScanBarcode, label: "Hub Inbound", sub: "Barcode Scan & Dispatch" },
    { icon: Truck, label: "Live Tracking", sub: "/track/:token" },
    { icon: MessageSquare, label: "Socket.IO Chat", sub: "Role-Based Visibility" },
    { icon: BellRing, label: "Web Push", sub: "COD & Alerts" },
];

export function Projects() {
    return (
        <section id="work" className="py-28 border-t border-white/5 relative">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle text-xs font-mono text-emerald-400 mb-4"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            FEATURED PROJECTS
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black mb-3 text-white"
                        >
                            Selected <span className="text-gradient-accent">Work</span>
                        </motion.h2>
                        <p className="text-slate-400 text-base md:text-lg max-w-xl">
                            Full-stack multi-tenant platforms and AI-powered applications engineered from database schema to live deployment.
                        </p>
                    </div>

                    <motion.a
                        href="https://github.com/krishnan15599"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-subtle text-sm font-medium text-slate-300 hover:text-white transition-all self-start md:self-auto"
                    >
                        <Github className="w-4 h-4 text-cyan-400" />
                        <span>github.com/krishnan15599</span>
                    </motion.a>
                </div>

                <div className="space-y-12">
                    {/* Project 1: Delivery CRM (Primary Featured Project) */}
                    <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6 }}
                        className="relative p-7 md:p-11 rounded-3xl glass border border-cyan-500/20 hover:border-cyan-400/40 transition-all overflow-hidden group"
                    >
                        <div className="absolute -top-32 -right-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/15 transition-colors" />

                        <div className="flex flex-wrap items-start justify-between gap-4 mb-6 relative z-10">
                            <div className="flex items-center gap-4">
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-white shadow-lg shadow-cyan-500/25">
                                    <Truck className="w-7 h-7" />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                            Full Stack Developer
                                        </span>
                                        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                                            Vercel + Render
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black text-white mt-1.5 group-hover:text-cyan-300 transition-colors">
                                        Delivery CRM — Multi-Tenant Logistics &amp; Fleet Platform
                                    </h3>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <Link
                                    href="/delivery-crm"
                                    className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-cyan-500/30 text-xs font-bold text-cyan-300 flex items-center gap-1.5 transition-all"
                                >
                                    View Case Study
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                                <a
                                    href="https://github.com/krishnan15599/Delivery-CRM"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-xl glass-subtle text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-all"
                                >
                                    <Github className="w-4 h-4" />
                                    Code
                                </a>
                                <a
                                    href="https://delivery-crm-eight.vercel.app"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-xs font-bold text-slate-950 flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all"
                                >
                                    Live UI
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>

                        <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 relative z-10 max-w-4xl">
                            A multi-tenant, full-stack CRM for last-mile delivery operations, hub inbound barcode scanning, agent dispatching, and cash-on-delivery (COD) settlement tracking across isolated organizations and teams.
                        </p>

                        {/* Dashboard Preview Screenshot */}
                        <Link
                            href="/delivery-crm"
                            className="block mb-8 relative z-10 w-full aspect-[16/9] max-h-[420px] rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/40 transition-all group/img"
                        >
                            <Image
                                src="/assets/delivery-crm-dashboard.png"
                                alt="Delivery CRM Operations Dashboard preview"
                                fill
                                className="object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.02]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/70 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                                Read Full Case Study <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                        </Link>

                        {/* Interactive Architecture Flow Diagram */}
                        <div className="mb-8 p-5 rounded-2xl bg-[#070b16]/90 border border-white/[0.08] relative z-10">
                            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                                End-to-End Multi-Tenant Logistics Pipeline
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                {deliveryFlowSteps.map((step, idx) => (
                                    <motion.div
                                        key={step.label}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.08 }}
                                        whileHover={{ y: -3 }}
                                        className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-400/35 transition-all"
                                    >
                                        <step.icon className="w-4 h-4 text-cyan-400 mb-2" />
                                        <div className="text-xs font-bold text-white">{step.label}</div>
                                        <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                                            {step.sub}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Feature Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 relative z-10">
                            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                                    Multi-Tenant Operations
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                                    Hub inbound barcode scanning, agent dispatching, and COD settlement tracking across isolated organizations and teams.
                                </p>
                            </div>
                            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                    Layered API &amp; RBAC
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                                    Node.js/Express REST API &amp; PostgreSQL (Supabase) with JWT auth, RBAC (SuperAdmin, Admin, Manager, Agent), and API-key order ingestion tested with FreshKart.
                                </p>
                            </div>
                            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                                    Real-Time Tracking &amp; Push
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                                    Live customer tracking (<code className="text-cyan-300 font-mono text-xs">/track/:token</code>), delivery-linked Socket.IO support chat with role-based visibility, and Web Push notifications.
                                </p>
                            </div>
                        </div>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-2 relative z-10">
                            {[
                                "React 19",
                                "TypeScript",
                                "Vite",
                                "Tailwind CSS",
                                "TanStack Query",
                                "Node.js",
                                "Express.js",
                                "PostgreSQL (Supabase)",
                                "Socket.IO",
                                "Web Push",
                            ].map((t) => (
                                <span
                                    key={t}
                                    className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.article>

                    {/* Project 2: Animora */}
                    <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6 }}
                        className="relative p-7 md:p-11 rounded-3xl glass hover:border-indigo-400/35 transition-all overflow-hidden group"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20">
                                        <Sparkles className="w-6 h-6" />
                                    </div>
                                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                                        AI Character Platform
                                    </span>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-indigo-300 transition-colors">
                                    Animora — AI Character Chat Platform
                                </h3>

                                <p className="text-slate-400 text-base leading-relaxed mb-6">
                                    Independently planned and deployed an AI character chat platform using Next.js and React with OpenRouter APIs. Cached chat history locally in IndexedDB so conversations reload instantaneously without repeat server calls, backed by Supabase and Clerk.
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {[
                                        "Next.js",
                                        "React",
                                        "TypeScript",
                                        "OpenRouter API",
                                        "Supabase",
                                        "IndexedDB",
                                        "Clerk",
                                        "Tailwind CSS",
                                    ].map((t) => (
                                        <span
                                            key={t}
                                            className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <Link
                                        href="/animora"
                                        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
                                    >
                                        View Case Study
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <a
                                        href="https://anime-character-seven.vercel.app"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                                    >
                                        Live Demo <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                    <a
                                        href="https://github.com/krishnan15599/anime-chat"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
                                    >
                                        <Github className="w-4 h-4" /> GitHub
                                    </a>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="relative w-full h-64 md:h-72 rounded-2xl overflow-hidden border border-white/10 group-hover:border-indigo-400/30 transition-colors">
                                    <Image
                                        src="/assets/animore-home.png"
                                        alt="Animora AI Character Chat preview"
                                        fill
                                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.article>
                </div>
            </div>
        </section>
    );
}
