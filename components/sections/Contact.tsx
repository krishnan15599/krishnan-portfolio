"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, FileText, Github, Linkedin, Phone, Send } from "lucide-react";
import { resumeProfile } from "@/lib/resume-data";
import { EASE } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-paper outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-white/35 hover:border-white/20 focus:border-accent-light focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(147,165,255,0.15)]";

export function Contact() {
    const [copied, setCopied] = useState<"email" | "phone" | null>(null);
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    const copy = async (text: string, kind: "email" | "phone") => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(kind);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(null), 2200);
        } catch {
            // Clipboard can be unavailable (e.g. insecure context); the mailto link still works.
        }
    };

    const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((f) => ({ ...f, [field]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim() || "a visitor"}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${resumeProfile.email}?subject=${subject}&body=${body}`;
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    return (
        <section id="contact" className="relative py-28 md:py-36">
            <div className="container-page">
                <Reveal blur={false} y={40}>
                    <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-paper sm:px-12 md:px-16 md:py-20">
                        {/* Background */}
                        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                            <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,#000_20%,transparent_70%)]" />
                            <div className="absolute -left-24 -top-24 h-96 w-96 animate-blob rounded-full bg-accent/50 blur-[110px]" />
                            <div
                                className="absolute -bottom-32 right-0 h-80 w-80 animate-blob rounded-full bg-[#ffb48a]/20 blur-[110px]"
                                style={{ animationDelay: "-9s" }}
                            />
                        </div>

                        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
                            <div className="lg:col-span-6">
                                <SectionHeading
                                    index="05"
                                    label="Contact"
                                    tone="dark"
                                    className="mb-8 md:mb-10"
                                    lines={[
                                        "Have a role in mind?",
                                        <>
                                            <span className="font-serif font-normal italic text-accent-light">
                                                Let&apos;s talk.
                                            </span>
                                        </>,
                                    ]}
                                    description="Open to Software Engineer and Full-Stack roles at SaaS and product companies, especially Angular, React, TypeScript, real-time Node.js and AI-powered systems."
                                />

                                <Reveal delay={0.15}>
                                    <div className="eyebrow text-white/50">Email me directly</div>
                                    <div className="relative mt-3 flex flex-wrap items-center gap-3">
                                        <a
                                            href={`mailto:${resumeProfile.email}`}
                                            className="break-all font-display text-2xl font-medium tracking-tight underline decoration-white/25 decoration-1 underline-offset-[10px] transition-colors duration-300 hover:decoration-accent-light sm:text-3xl"
                                        >
                                            {resumeProfile.email}
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => copy(resumeProfile.email, "email")}
                                            aria-label="Copy email address"
                                            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:bg-white hover:text-ink"
                                        >
                                            <AnimatePresence mode="wait" initial={false}>
                                                <motion.span
                                                    key={copied === "email" ? "check" : "copy"}
                                                    initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
                                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                                    exit={{ scale: 0.5, opacity: 0, rotate: 30 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    {copied === "email" ? (
                                                        <Check className="h-4 w-4 text-emerald-400" />
                                                    ) : (
                                                        <Copy className="h-4 w-4" />
                                                    )}
                                                </motion.span>
                                            </AnimatePresence>
                                        </button>
                                    </div>

                                    <div className="mt-6 flex items-center gap-3 text-white/70">
                                        <Phone className="h-4 w-4" />
                                        <a href={`tel:+91${resumeProfile.phone}`} className="transition-colors hover:text-white">
                                            {resumeProfile.phoneFormatted}
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => copy(resumeProfile.phoneFormatted, "phone")}
                                            className="rounded-full px-2 py-0.5 text-xs text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                                        >
                                            {copied === "phone" ? "Copied" : "Copy"}
                                        </button>
                                    </div>

                                    <div className="mt-10 flex flex-wrap gap-2.5">
                                        <a
                                            href={resumeProfile.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn h-11 border border-white/15 px-5 text-white/85 hover:border-white hover:text-white"
                                        >
                                            <Linkedin className="h-4 w-4" />
                                            LinkedIn
                                        </a>
                                        <a
                                            href={resumeProfile.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn h-11 border border-white/15 px-5 text-white/85 hover:border-white hover:text-white"
                                        >
                                            <Github className="h-4 w-4" />
                                            GitHub
                                        </a>
                                        <Link href="/resume" className="btn h-11 bg-white px-5 text-ink hover:bg-accent-light">
                                            <FileText className="h-4 w-4" />
                                            Resume
                                        </Link>
                                    </div>
                                </Reveal>
                            </div>

                            <Reveal delay={0.2} className="lg:col-span-6">
                                <form
                                    onSubmit={handleSubmit}
                                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8"
                                >
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <label htmlFor="contact-name" className="text-sm font-medium text-white/75">
                                                Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                required
                                                autoComplete="name"
                                                value={form.name}
                                                onChange={update("name")}
                                                placeholder="Your name"
                                                className={inputClass}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="contact-email" className="text-sm font-medium text-white/75">
                                                Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                value={form.email}
                                                onChange={update("email")}
                                                placeholder="you@company.com"
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-5 space-y-2">
                                        <label htmlFor="contact-message" className="text-sm font-medium text-white/75">
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={6}
                                            value={form.message}
                                            onChange={update("message")}
                                            placeholder="Hi Krishnan, I'd like to talk about…"
                                            className={`${inputClass} resize-none`}
                                        />
                                    </div>

                                    <Magnetic strength={0.12} className="mt-6 block w-full">
                                        <button type="submit" className="btn btn-accent group h-14 w-full text-base">
                                            <AnimatePresence mode="wait" initial={false}>
                                                <motion.span
                                                    key={sent ? "sent" : "idle"}
                                                    initial={{ y: 14, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -14, opacity: 0 }}
                                                    transition={{ duration: 0.25, ease: EASE }}
                                                    className="inline-flex items-center gap-2"
                                                >
                                                    {sent ? (
                                                        <>
                                                            Opening your email app
                                                            <Check className="h-4 w-4" />
                                                        </>
                                                    ) : (
                                                        <>
                                                            Send message
                                                            <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                                                        </>
                                                    )}
                                                </motion.span>
                                            </AnimatePresence>
                                        </button>
                                    </Magnetic>
                                    <p className="mt-4 text-center text-xs text-white/45">
                                        Opens your email app with the message pre-filled.
                                    </p>
                                </form>
                            </Reveal>
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Copy toast */}
            <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center">
                <AnimatePresence>
                    {copied && (
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.95 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper shadow-2xl ring-1 ring-white/10"
                        >
                            <Check className="h-4 w-4 text-emerald-400" />
                            {copied === "email" ? "Email copied to clipboard" : "Phone number copied"}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
