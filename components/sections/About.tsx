"use client";

import { motion } from "framer-motion";
import {
    User,
    Code2,
    Globe,
    Radio,
    Wallet,
    Workflow,
    ShieldCheck,
    Server,
} from "lucide-react";

const stats = [
    { icon: User, label: "Experience", value: "3+ Years" },
    { icon: Code2, label: "Frontend", value: "Angular 19 · React" },
    { icon: Globe, label: "Backend", value: "Node.js · Supabase" },
];

const architecturePillars = [
    {
        icon: Workflow,
        title: "Omnichannel Automation",
        desc: "Visual flow builders (WhatsApp, RCS, IVR), DLT SMS, and scheduled campaign orchestration.",
        accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
        icon: Radio,
        title: "Real-Time Comms & Voice",
        desc: "WebSocket chat inboxes with offline outbox, plus browser WebRTC/SIP.js/Plivo calling.",
        accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
        icon: Wallet,
        title: "Billing & White-Label SaaS",
        desc: "End-to-end Razorpay recharge wallets, GST invoicing, partner portals & brand theming.",
        accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
        icon: Server,
        title: "Multi-Tenant Full-Stack",
        desc: "Node.js, Express, PostgreSQL & Socket.IO systems with JWT RBAC and webhook ingestion.",
        accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
];

export function About() {
    return (
        <section id="about" className="py-28 relative overflow-hidden border-t border-white/5">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* Left Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle text-xs font-mono text-cyan-400 mb-6">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            ABOUT ME
                        </div>

                        <h2 className="text-3xl md:text-5xl font-black mb-7 leading-[1.12] text-white">
                            Turning complex SaaS workflows into{" "}
                            <span className="text-gradient-accent">fast, reliable products</span>.
                        </h2>

                        <div className="space-y-5 text-slate-400 text-base md:text-lg leading-relaxed">
                            <p>
                                I&apos;m a Software Engineer with <span className="text-white font-semibold">3+ years</span> of hands-on experience building enterprise SaaS, CRM, and omnichannel communication platforms. At{" "}
                                <span className="text-white font-semibold">MsgKart</span> (2 years), I ship across four production applications — an{" "}
                                <span className="text-cyan-300">Angular 19 CRM</span> and three{" "}
                                <span className="text-indigo-300">React + TypeScript</span> portals (Collections, Super Admin, and Partner/White-Label).
                            </p>
                            <p>
                                From WebSocket real-time inboxes and WebRTC browser calling to Razorpay billing engines and micro-frontend{" "}
                                <code className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-cyan-300 font-mono">
                                    iframe / postMessage
                                </code>{" "}
                                integrations, I own features from requirement analysis through production deployment.
                            </p>
                            <p>
                                Outside work, I build full-stack systems with{" "}
                                <span className="text-white font-medium">Node.js, Express, PostgreSQL (Supabase), and Socket.IO</span> — including a multi-tenant Delivery CRM for last-mile logistics.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-3 gap-3.5">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    whileHover={{ y: -3 }}
                                    className="p-4 rounded-2xl glass-subtle flex flex-col items-start group hover:border-cyan-500/30 transition-all"
                                >
                                    <stat.icon className="w-5 h-5 text-cyan-400 mb-2.5 group-hover:scale-110 transition-transform" />
                                    <span className="text-base md:text-lg font-bold text-white mb-0.5">
                                        {stat.value}
                                    </span>
                                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                                        {stat.label}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Interactive Engineering Blueprint */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 relative"
                    >
                        <div className="p-6 sm:p-8 rounded-3xl glass relative overflow-hidden">
                            <div className="absolute -top-24 -right-24 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                    <span className="ml-2 text-xs font-mono text-slate-400">
                                        krishnan.architecture.ts
                                    </span>
                                </div>
                                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    Production Ready
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                                {architecturePillars.map((pillar, idx) => (
                                    <motion.div
                                        key={pillar.title}
                                        initial={{ opacity: 0, y: 14 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 + idx * 0.08 }}
                                        whileHover={{ y: -4, scale: 1.01 }}
                                        className="p-4 rounded-2xl bg-[#070b16]/90 border border-white/[0.07] hover:border-cyan-400/30 transition-all group"
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${pillar.accent} group-hover:scale-110 transition-transform`}
                                        >
                                            <pillar.icon className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-sm font-bold text-white mb-1.5">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-xs text-slate-400 leading-relaxed">
                                            {pillar.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
