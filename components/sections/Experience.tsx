"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Briefcase,
    Building2,
    MapPin,
    Calendar,
    CheckCircle2,
    Layers,
    ExternalLink,
} from "lucide-react";

const msgkartApps = [
    {
        id: "crm",
        name: "CRM (Angular 19)",
        host: "crm.msgkart.com",
        summary:
            "Enterprise omnichannel CRM with Campaign Manager (WhatsApp, RCS, SMS), WebSocket Chat Inbox, WebRTC/SIP.js/Plivo Calling, DrawFlow/IVR Studio, Razorpay Wallet & Billing, AI Voice/Chat Agents, Leads, Contacts, and Ticketing.",
    },
    {
        id: "collections",
        name: "Collections Portal (React)",
        host: "Msgkart & Digitap",
        summary:
            "Loan recovery & collections suite featuring AND/OR bucket rules, scheduled multi-channel sends, overdue case management, agent desk with promise-to-pay & payment links, browser calling, bulk CSV upload, and embedded Angular Studio iframes.",
    },
    {
        id: "superadmin",
        name: "Super Admin (React)",
        host: "admin.msgkart.com",
        summary:
            "Platform governance console for business onboarding approvals, reseller plans, subscription bundle & pulse-rate overrides, per-business wallet credits/debits, partner credit top-ups, and platform-wide traffic analytics.",
    },
    {
        id: "partner",
        name: "Partner Portal (React)",
        host: "White-label Domains",
        summary:
            "Reseller & white-label partner portal with a 4-step customer onboarding wizard, customer rate-card & service requests, wallet recharge requests, custom DNS/SSL domain settings, and live-preview brand-colour theming.",
    },
];

const experiences = [
    {
        role: "Software Engineer",
        company: "MsgKart",
        location: "Bengaluru, India",
        date: "Dec 2024 – Present (2 yrs)",
        subtitle:
            "AI-powered SaaS CRM platform for omnichannel business communication across WhatsApp, RCS, SMS, Email, and Voice.",
        hasEcosystem: true,
        points: [
            "Built Campaign Manager workflows in Angular 19 and TypeScript across WhatsApp, RCS, and SMS: template & flow campaigns, scheduled sends, audience targeting (CSV, tags, queries), rechurn logic, credit checks, and RCS-to-SMS fallback.",
            "Engineered a real-time WhatsApp/RCS inbox on a WebSocket layer with heartbeat, auto-reconnect, message status tracking (sent, delivered, read, failed), an offline outbox, and agent tools.",
            "Enabled browser-based WhatsApp Business Calling using WebRTC, SIP.js, and Plivo SDK: call pop-ups, click-to-call, auto-dialer, and a calling dashboard with recordings and transcripts.",
            "Produced visual automation tools: drag-and-drop WhatsApp chatbot flow builder, RCS flow & form builders, Meta WhatsApp Flows, IVR flow builder, and a DLT-compliant SMS module.",
            "Owned the Recharge Wallet and Billing modules end-to-end — GST calculation, real-time pricing, usage, statements, rate card, invoices, and Razorpay payment integration.",
            "Built React + TypeScript Collections, Super Admin, and Partner (reseller / white-label) portals, and integrated Angular & React apps via an iframe/postMessage layer plus Zoho and webhook integrations.",
        ],
    },
    {
        role: "Frontend Developer",
        company: "Propass",
        location: "Coimbatore, India",
        date: "Nov 2023 – Nov 2024",
        subtitle: "Event ticketing and booking platform.",
        hasEcosystem: false,
        points: [
            "Crafted responsive dashboards and customer-facing booking modules using React, Material UI, and Bootstrap.",
            "Authored reusable UI components and optimized performance across event listing, ticket booking, and payment workflows.",
            "Proposed UX improvements for high-traffic flows and integrated REST APIs across multiple modules with backend developers.",
        ],
    },
    {
        role: "Associate Software Engineer",
        company: "Tech Mahindra",
        location: "India",
        date: "Aug 2021 – Sep 2022",
        subtitle: "Enterprise application development and cloud support workflows.",
        hasEcosystem: false,
        points: [
            "Completed structured training in enterprise application development, cloud platforms (Azure, AWS, Terraform), and support workflows.",
            "Supported bug fixing, cross-browser testing, and JIRA defect tracking across production environments.",
        ],
    },
];

export function Experience() {
    const [activeApp, setActiveApp] = useState(msgkartApps[0].id);
    const currentApp = msgkartApps.find((a) => a.id === activeApp) ?? msgkartApps[0];

    return (
        <section id="experience" className="py-28 relative border-t border-white/5">
            <div className="max-w-6xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle text-xs font-mono text-indigo-400 mb-4">
                        <Briefcase className="w-3.5 h-3.5" />
                        EXPERIENCE
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
                        Professional <span className="text-gradient-accent">Journey</span>
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg max-w-2xl">
                        3+ years shipping enterprise SaaS platforms, real-time communication suites, and high-traffic consumer apps.
                    </p>
                </motion.div>

                <div className="relative space-y-10 before:hidden md:before:block before:absolute before:left-8 before:top-6 before:bottom-6 before:w-px before:bg-gradient-to-b before:from-cyan-500/60 before:via-indigo-500/40 before:to-transparent">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.role + exp.company}
                            initial={{ opacity: 0, y: 26 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ delay: i * 0.08, duration: 0.5 }}
                            className="relative md:pl-20"
                        >
                            {/* Timeline Dot */}
                            <div className="hidden md:flex absolute left-[23px] top-9 w-5 h-5 rounded-full bg-[#050811] border-2 border-cyan-400 items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                            </div>

                            <div className="p-7 md:p-10 rounded-3xl glass hover:border-cyan-500/30 transition-all group">
                                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6 pb-6 border-b border-white/10">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <h3 className="text-2xl md:text-3xl font-bold text-white">
                                                {exp.role}
                                            </h3>
                                            <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                                                {exp.company}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-400">{exp.subtitle}</p>
                                    </div>

                                    <div className="flex flex-wrap lg:flex-col lg:items-end gap-3 lg:gap-1.5 text-xs font-mono text-slate-400 shrink-0">
                                        <div className="flex items-center gap-1.5 text-slate-300">
                                            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                                            <span>{exp.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                                            <span>{exp.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Interactive MsgKart 4-App Ecosystem Switcher */}
                                {exp.hasEcosystem && (
                                    <div className="mb-8 p-5 rounded-2xl bg-[#070b16]/90 border border-white/[0.07]">
                                        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
                                                <Layers className="w-4 h-4" />
                                                MsgKart 4-App Production Ecosystem
                                            </div>
                                            <span className="text-[11px] font-mono text-slate-500">
                                                Click to inspect each portal
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {msgkartApps.map((app) => {
                                                const isActive = app.id === activeApp;
                                                return (
                                                    <button
                                                        key={app.id}
                                                        type="button"
                                                        onClick={() => setActiveApp(app.id)}
                                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                                            isActive
                                                                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-white border border-cyan-400/50 shadow-sm"
                                                                : "bg-white/[0.03] text-slate-400 border border-white/5 hover:text-white hover:bg-white/[0.06]"
                                                        }`}
                                                    >
                                                        {app.name}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={currentApp.id}
                                                initial={{ opacity: 0, y: 6 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -6 }}
                                                transition={{ duration: 0.2 }}
                                                className="p-4 rounded-xl bg-white/[0.02] border border-white/5"
                                            >
                                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                                    <span className="text-sm font-bold text-white">
                                                        {currentApp.name}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                                                        <ExternalLink className="w-3 h-3" />
                                                        {currentApp.host}
                                                    </span>
                                                </div>
                                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                                                    {currentApp.summary}
                                                </p>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                )}

                                <ul className="space-y-3.5">
                                    {exp.points.map((point, j) => (
                                        <motion.li
                                            key={j}
                                            initial={{ opacity: 0, x: 8 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: j * 0.04 }}
                                            className="flex items-start gap-3 text-slate-400 group/item"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0 opacity-70 group-hover/item:opacity-100 transition-opacity" />
                                            <span className="text-sm md:text-base leading-relaxed group-hover/item:text-slate-200 transition-colors">
                                                {point}
                                            </span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
