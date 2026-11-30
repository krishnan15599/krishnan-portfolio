"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send, Copy, Check } from "lucide-react";

export function Contact() {
    const [copied, setCopied] = useState<"email" | "phone" | null>(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleCopy = async (text: string, type: "email" | "phone") => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(type);
            setTimeout(() => setCopied(null), 2000);
        } catch {
            // Clipboard may be unavailable in restricted contexts
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(
            `Portfolio Inquiry from ${name.trim() || "Visitor"}`
        );
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );
        window.location.href = `mailto:Krishnan15599@gmail.com?subject=${subject}&body=${body}`;
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3500);
    };

    return (
        <section id="contact" className="py-28 relative border-t border-white/5">
            <div className="max-w-6xl mx-auto px-4">
                <div className="p-7 md:p-14 rounded-3xl glass relative overflow-hidden">
                    <div className="absolute -top-28 -right-28 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-28 -left-28 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 relative z-10">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-5xl font-black mb-6 leading-[1.1] text-white"
                            >
                                Let&apos;s Build Something{" "}
                                <span className="text-gradient-accent">Impactful</span>
                            </motion.h2>

                            <p className="text-base md:text-lg text-slate-400 mb-10 leading-relaxed">
                                Open to Software Engineer / Full-Stack opportunities in SaaS and product companies — especially Angular, React, TypeScript, and real-time Node.js platforms.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-cyan-400/30 transition-all">
                                    <a
                                        href="mailto:Krishnan15599@gmail.com"
                                        className="flex items-center gap-4 group min-w-0"
                                    >
                                        <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
                                                Email
                                            </div>
                                            <div className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-300 transition-colors truncate">
                                                Krishnan15599@gmail.com
                                            </div>
                                        </div>
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("Krishnan15599@gmail.com", "email")}
                                        aria-label="Copy email"
                                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                                    >
                                        {copied === "email" ? (
                                            <Check className="w-4 h-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-cyan-400/30 transition-all">
                                    <a
                                        href="tel:+919994094528"
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
                                                Phone
                                            </div>
                                            <div className="text-sm sm:text-base font-medium text-white group-hover:text-indigo-300 transition-colors">
                                                +91 99940 94528
                                            </div>
                                        </div>
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("+91 99940 94528", "phone")}
                                        aria-label="Copy phone"
                                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                                    >
                                        {copied === "phone" ? (
                                            <Check className="w-4 h-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <motion.a
                                    href="https://www.linkedin.com/in/krishnan-k-a2bb4a17b/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -2 }}
                                    className="px-4 py-3 rounded-xl glass-subtle text-slate-300 hover:text-white hover:border-cyan-400/40 flex items-center gap-2 text-sm font-medium transition-all"
                                >
                                    <Linkedin className="w-4 h-4 text-cyan-400" />
                                    LinkedIn
                                </motion.a>
                                <motion.a
                                    href="https://github.com/krishnan15599"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -2 }}
                                    className="px-4 py-3 rounded-xl glass-subtle text-slate-300 hover:text-white hover:border-white/30 flex items-center gap-2 text-sm font-medium transition-all"
                                >
                                    <Github className="w-4 h-4" />
                                    GitHub
                                </motion.a>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase tracking-wider text-slate-400 ml-1">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Your name"
                                            className="w-full p-4 rounded-2xl bg-[#070b16]/80 border border-white/10 focus:border-cyan-400/50 outline-none transition-all text-white placeholder:text-slate-600"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-mono uppercase tracking-wider text-slate-400 ml-1">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@company.com"
                                            className="w-full p-4 rounded-2xl bg-[#070b16]/80 border border-white/10 focus:border-cyan-400/50 outline-none transition-all text-white placeholder:text-slate-600"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 ml-1">
                                        Message
                                    </label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Hi Krishnan, I'd like to discuss..."
                                        className="w-full p-4 rounded-2xl bg-[#070b16]/80 border border-white/10 focus:border-cyan-400/50 outline-none transition-all text-white placeholder:text-slate-600 resize-none"
                                    />
                                </div>
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all cursor-pointer"
                                >
                                    <span>{submitted ? "Opening Email Client..." : "Send Message"}</span>
                                    <Send className="w-4 h-4" />
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>

            <footer className="mt-20 pt-10 border-t border-white/5 text-center">
                <p className="text-slate-500 text-xs font-mono">
                    © 2026 Krishnan K · Bengaluru, India · Built with Next.js, Tailwind CSS &amp; Framer Motion
                </p>
            </footer>
        </section>
    );
}
