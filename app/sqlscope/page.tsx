"use client";

import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Github,
    ExternalLink,
    Database,
    Layout,
    Shield,
    Terminal,
    Lock,
    Bot,
    Server,
} from "lucide-react";

const pipelineSteps = [
    { icon: Terminal, label: "Monaco Studio", sub: "Tabs & Schema Tree" },
    { icon: Shield, label: "Express 5 API", sub: "CORS + Rate Limit" },
    { icon: Lock, label: "Session Store", sub: "In-Memory Creds" },
    { icon: Database, label: "PG / MySQL", sub: "BEGIN READ ONLY" },
    { icon: Bot, label: "Gemini AI", sub: "Schema-Aware SQL" },
];

export default function SqlScopeCaseStudy() {
    return (
        <main className="min-h-screen bg-[#050811] text-white selection:bg-indigo-500/30">
            <Navbar />

            {/* Hero Header */}
            <div className="pt-32 pb-20 border-b border-white/5 bg-[#070b16]/80 relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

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
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-indigo-300 bg-indigo-500/15 rounded-full border border-indigo-500/30">
                                    Full Stack Developer
                                </span>
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20">
                                    PostgreSQL &amp; MySQL
                                </span>
                                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-slate-300 bg-white/[0.04] rounded-full border border-white/10">
                                    Vercel + Render + Supabase
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tight text-white">
                                SQL<span className="text-gradient-accent">Scope</span>
                            </h1>

                            <p className="text-lg md:text-2xl text-slate-400 leading-relaxed font-medium">
                                A zero-install, browser-based SQL client for PostgreSQL and MySQL with a Monaco editor, schema explorer, AI SQL assistant, and transaction-level read-only safety.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a
                                href="https://github.com/krishnan15599/SQLScope"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3 rounded-xl glass-subtle hover:bg-white/[0.08] flex items-center gap-2 font-semibold text-sm transition-colors text-slate-200"
                            >
                                <Github className="w-4 h-4" />
                                Source Code
                            </a>
                            <a
                                href="https://sqlscope.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 flex items-center gap-2 font-bold text-sm text-white transition-all shadow-lg shadow-indigo-500/20"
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
                        className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden glass border border-indigo-500/20 p-2.5"
                    >
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/assets/sqlscope-workspace.png"
                                alt="SQLScope Workspace with Schema Explorer, Monaco Editor, and Results Grid"
                                fill
                                className="object-cover object-top"
                                priority
                            />
                        </div>
                        <div className="absolute bottom-5 left-5 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-indigo-300">
                            SQL Workspace, Schema Explorer &amp; Paginated Results Grid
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
                                    src="/assets/sqlscope-ai.png"
                                    alt="SQLScope Gemini AI SQL Assistant Panel"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-cyan-300">
                                Schema-Aware Gemini AI SQL Assistant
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
                                    src="/assets/sqlscope-connect.png"
                                    alt="SQLScope Database Connection Dialog and One-Click Demo"
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>
                            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-xs font-mono text-emerald-300">
                                PostgreSQL / MySQL Connect &amp; One-Click Demo
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Case Study Body */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-14">
                    <div className="space-y-16">
                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                                <Database className="w-7 h-7 text-indigo-400" />
                                Project Overview
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                SQLScope eliminates the friction of downloading desktop database clients when you just want to inspect a schema, test a query, or explore a dataset. Open the browser, connect to PostgreSQL or MySQL (or click &ldquo;Try Demo&rdquo; to explore a live Supabase shop database), write queries in VS Code&apos;s Monaco Editor, and inspect sortable results—all backed by an Express 5 proxy built to be safely exposed to the public internet.
                            </p>
                        </section>

                        {/* Pipeline Diagram */}
                        <section className="p-6 rounded-3xl bg-[#070b16]/90 border border-white/[0.08]">
                            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-5 flex items-center gap-2">
                                <Server className="w-4 h-4 text-indigo-400" />
                                How It Works: Browser-to-Database Execution Pipeline
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                {pipelineSteps.map((step) => (
                                    <div
                                        key={step.label}
                                        className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
                                    >
                                        <step.icon className="w-4 h-4 text-indigo-400 mb-2" />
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
                                <Shield className="w-7 h-7 text-cyan-400" />
                                Security &amp; Engineering Highlights
                            </h2>

                            <div className="space-y-6">
                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        Database-Enforced Read-Only Safety
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        Instead of relying on fragile SQL string-matching to block accidental writes, SQLScope wraps queries in real database transactions (<code className="text-cyan-300 font-mono text-sm">BEGIN READ ONLY</code>), enforces per-query timeouts (15s default), and caps result sets at 1,000 rows. The built-in demo user (<code className="text-cyan-300 font-mono text-sm">sqlscope_demo</code>) is restricted to <code className="text-cyan-300 font-mono text-sm">SELECT</code>-only privileges at the PostgreSQL role level.
                                    </p>
                                </div>

                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        SSRF Protection &amp; In-Memory Credential Isolation
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        Because browsers cannot open raw TCP sockets to databases, the Express 5 API acts as a secure bridge. Database credentials never leave server memory (<code className="text-cyan-300 font-mono text-sm">SessionManager</code>) and the browser only holds an ephemeral session ID. In production, <code className="text-cyan-300 font-mono text-sm">hostGuard</code> blocks connections to localhost and private IP ranges to prevent SSRF attacks, alongside Helmet headers, strict origin CORS, and API rate limiting.
                                    </p>
                                </div>

                                <div className="p-7 rounded-3xl glass border border-white/10">
                                    <h3 className="text-xl font-bold mb-3 text-white">
                                        Schema-Aware Gemini AI SQL Assistant
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        The integrated AI Assistant serializes the active database&apos;s schemas, tables, column types, and primary keys into a bounded prompt context for Google Gemini (with automatic model fallback across Gemini 2.5 Flash / Flash Lite). Users can generate SQL from natural language, explain complex queries, or debug failing statements with one click.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-white">
                                <Layout className="w-7 h-7 text-emerald-400" />
                                Key Features
                            </h2>
                            <ul className="space-y-5 text-base md:text-lg text-slate-400">
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Multi-Tab Monaco SQL Editor:</strong> Full VS Code SQL syntax highlighting, multiple independent query tabs, <code className="text-cyan-300 font-mono text-sm">Ctrl+Enter</code> execution, and persistent dark/light theme.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Interactive Schema Explorer:</strong> Browse databases, schemas, tables, views, and column metadata (data types, primary keys, nullability) in real time.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Sortable, Paginated Results Grid:</strong> Built with TanStack Table for 100-row client-side pagination, column sorting, NULL styling, and full-value tooltips on long text.
                                    </span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2.5 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">Shared Type-Safe Monorepo:</strong> End-to-end TypeScript contracts via <code className="text-cyan-300 font-mono text-sm">@sqlscope/shared</code>, validated with Zod and tested with Vitest &amp; Supertest.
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
                                    "Vite + Tailwind CSS",
                                    "Monaco Editor",
                                    "TanStack Query & Table",
                                    "Zustand",
                                    "Node.js 22 + Express 5",
                                    "pg & mysql2 Drivers",
                                    "Gemini AI API",
                                    "Zod Validation",
                                    "Vitest + Supertest",
                                    "Vercel + Render + Supabase",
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
