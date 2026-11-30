"use client";

import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Github,
    ExternalLink,
    Truck,
    Database,
    Layout,
    Shield,
    ScanBarcode,
    MessageSquare,
    BellRing,
} from "lucide-react";

const pipelineSteps = [
    { icon: Database, label: "FreshKart API", sub: "/api/integrations/orders" },
    { icon: ScanBarcode, label: "Hub Inbound", sub: "Barcode Scan & Dispatch" },
    { icon: Truck, label: "Live Tracking", sub: "/track/:token" },
    { icon: MessageSquare, label: "Socket.IO Chat", sub: "Role-Based Visibility" },
    { icon: BellRing, label: "Web Push", sub: "COD & Alerts" },
];

export default function DeliveryCrmCaseStudy() {
    return (
        <main className="min-h-screen bg-[#050811] text-white selection:bg-cyan-500/30">
            <Navbar />

            {/* Hero Header */}
            <div className="pt-32 pb-20 border-b border-white/5 bg-[#070b16]/80 relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <Link
                        href="/#work"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Projects</span>
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-8"
                    >
                        <div className="max-w-3xl">
                            <div className="flex flex-wrap items-center gap-2.5 mb-6">
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/15 rounded-full border border-emerald-500/30">
                                    Full Stack Developer
                                </span>
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20">
                                    Multi-Tenant SaaS
                                </span>
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-slate-300 bg-white/[0.04] rounded-full border border-white/10">
                                    Vercel + Render
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tight text-white">
                                Delivery <span className="text-gradient-accent">CRM</span>
                            </h1>

                            <p className="text-lg md:text-2xl text-slate-400 leading-relaxed font-medium">
                                A multi-tenant logistics &amp; fleet operations platform for last-mile delivery tracking, hub inbound scanning, agent dispatch, and COD cash reconciliation.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a
                                href="https://github.com/krishnan15599/Delivery-CRM"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3 rounded-xl glass-subtle hover:bg-white/[0.08] flex items-center gap-2 font-semibold text-sm transition-colors text-slate-200"
                            >
                                <Github className="w-4 h-4" />
                                Source Code
                            </a>
                            <a
                                href="https://delivery-crm-eight.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:opacity-95 flex items-center gap-2 font-bold text-sm text-slate-950 transition-all shadow-lg shadow-cyan-500/20"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live UI
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="py-20 max-w-7xl mx-auto px-4">
                {/* Screenshots Showcase */}
                <div className="mb-24 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden glass border border-cyan-500/20 p-2.5"
                    >
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/assets/delivery-crm-dashboard.png"
                                alt="Delivery CRM Operations Dashboard"
                                fill
                                className="object-cover object-top"
                                priority
                            />
                        </div>
                        <div className="absolute bottom-5 left-5 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-cyan-300">
                            Operations Dashboard &amp; COD Metrics
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden glass border border-white/10 p-2"
                        >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/assets/delivery-crm-deliveries.png"
                                    alt="Delivery CRM Shipment Lifecycle Table"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-slate-200">
                                Deliveries &amp; Dispatch Queue
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08 }}
                            className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden glass border border-white/10 p-2"
                        >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/assets/delivery-crm-tracking.png"
                                    alt="Live Customer Tracking and Support Chat"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-emerald-300">
                                Public Tracking &amp; Socket.IO Chat
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative w-full aspect-[16/9] max-w-4xl mx-auto rounded-3xl overflow-hidden glass border border-white/10 p-2"
                    >
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/assets/delivery-crm-login.png"
                                alt="Delivery CRM Branded Login and PWA Install"
                                fill
                                className="object-cover object-center"
                            />
                        </div>
                        <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-slate-200">
                            Branded Auth &amp; PWA Install Flow
                        </div>
                    </motion.div>
                </div>

                {/* Case Study Body */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-14">
                    <div className="space-y-16">
                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                                <Truck className="w-7 h-7 text-cyan-400" />
                                Project Overview
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                Delivery CRM was engineered to unify fragmented last-mile logistics workflows into a single multi-tenant platform. Businesses can onboard isolated organizations, ingest orders automatically from external e-commerce storefronts via API keys, scan parcels at regional hubs, dispatch field riders, and reconcile Cash-on-Delivery (COD) collections in real time.
                            </p>
                        </section>

                        {/* Pipeline Diagram */}
                        <section className="p-6 rounded-3xl bg-[#070b16]/90 border border-white/[0.08]">
                            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-5 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-cyan-400" />
                                End-to-End Multi-Tenant Logistics Pipeline
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                {pipelineSteps.map((step) => (
                                    <div
                                        key={step.label}
                                        className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
                                    >
                                        <step.icon className="w-4 h-4 text-cyan-400 mb-2" />
                                        <div className="text-xs font-bold text-white">{step.label}</div>
                                        <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                                            {step.sub}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-white">
                                <Database className="w-7 h-7 text-emerald-400" />
                                Technical Challenges Conquered
                            </h2>

                            <div className="space-y-6">
                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        Multi-Tenant Isolation &amp; 4-Tier RBAC
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        Every organization operates in an isolated tenant boundary backed by PostgreSQL (Supabase) and Express middleware. JWT authentication resolves the user&apos;s organization, team, and role (<code className="text-cyan-300 font-mono text-sm">SuperAdmin</code>, <code className="text-cyan-300 font-mono text-sm">Admin</code>, <code className="text-cyan-300 font-mono text-sm">Manager</code>, <code className="text-cyan-300 font-mono text-sm">Agent</code>) to enforce strict route and record-level access control.
                                    </p>
                                </div>

                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        Real-Time Tracking &amp; Role-Scoped Socket.IO Chat
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        Customers track shipments via tokenized public links (<code className="text-cyan-300 font-mono text-sm">/track/:token</code>) without needing an account. Each delivery has a linked Socket.IO chat channel where message visibility and send permissions adapt dynamically between customers, assigned riders, and support staff.
                                    </p>
                                </div>

                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        Merchant API Ingestion &amp; COD Reconciliation
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        Merchants generate scoped API keys to push orders directly into <code className="text-cyan-300 font-mono text-sm">/api/integrations/orders</code> (verified end-to-end with the built-in FreshKart demo storefront). Orders move through hub barcode scanning, rider proof-of-delivery, and pending-to-settled cash reconciliation.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                                <Layout className="w-7 h-7 text-indigo-400" />
                                Key Features
                            </h2>
                            <ul className="space-y-5 text-base md:text-lg text-slate-400">
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Hub Inbound &amp; Barcode Dispatch:</strong> Scan incoming parcels at hub checkpoints, bulk-assign riders, and print shipping labels.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">COD Cash Settlement Tracking:</strong> Real-time visibility into pending cash-on-delivery balances per rider and settled collections.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Web Push &amp; PWA Support:</strong> VAPID-powered browser push notifications for dispatch and COD updates, installable as a Progressive Web App.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Dedicated Rider Mobile View:</strong> Streamlined field view for agents to update delivery statuses and capture proof of delivery.
                                    </span>
                                </li>
                            </ul>
                        </section>
                    </div>

                    <div>
                        <div className="sticky top-28 p-7 rounded-3xl glass border border-white/10">
                            <h3 className="text-xs font-mono font-bold mb-5 uppercase tracking-widest text-slate-400">
                                Architecture Stack
                            </h3>
                            <div className="flex flex-col gap-2.5">
                                {[
                                    "React 19 + TypeScript",
                                    "Vite",
                                    "Tailwind CSS v4",
                                    "TanStack Query",
                                    "Recharts",
                                    "Node.js + Express 5",
                                    "PostgreSQL (Supabase)",
                                    "Socket.IO Realtime",
                                    "Web Push (VAPID)",
                                    "JWT + API Key Auth",
                                ].map((tech) => (
                                    <div
                                        key={tech}
                                        className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm font-mono text-slate-300"
                                    >
                                        {tech}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
