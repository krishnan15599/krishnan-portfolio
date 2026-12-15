"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { resumeProfile } from "@/lib/resume-data";
import { EASE } from "@/lib/motion";

const footerLinks = [
    { href: "/#about", label: "About" },
    { href: "/#experience", label: "Experience" },
    { href: "/#work", label: "Work" },
    { href: "/#skills", label: "Skills" },
    { href: "/resume", label: "Resume" },
];

const socials = [
    { href: resumeProfile.github, label: "GitHub", icon: Github },
    { href: resumeProfile.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: `mailto:${resumeProfile.email}`, label: "Email", icon: Mail },
];

export function Footer() {
    return (
        <footer className="no-print relative overflow-hidden border-t border-line">
            <div className="container-page flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xs">
                    <div className="flex items-center gap-2.5">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-display text-sm font-bold text-paper">
                            KK
                        </span>
                        <span className="font-display text-lg font-semibold tracking-tight">
                            {resumeProfile.displayName}
                        </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                        Software Engineer in {resumeProfile.location}, building real-time SaaS products
                        with Angular, React, TypeScript & Node.js.
                    </p>
                </div>

                <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
                    {footerLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-neutral-600 transition-colors hover:text-accent"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    {socials.map(({ href, label, icon: Icon }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            aria-label={label}
                            className="btn-icon h-11 w-11"
                        >
                            <Icon className="h-4 w-4" />
                        </a>
                    ))}
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="Back to top"
                        className="group ml-2 grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-accent"
                    >
                        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </button>
                </div>
            </div>

            <div className="container-page flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-600 sm:flex-row sm:justify-between">
                <span suppressHydrationWarning>
                    © {new Date().getFullYear()} {resumeProfile.displayName}
                </span>
                <span>Built with Next.js, Tailwind CSS & Framer Motion</span>
            </div>

            {/* Oversized wordmark */}
            <motion.div
                aria-hidden
                initial={{ y: "40%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
                className="pointer-events-none -mb-[0.22em] select-none text-center whitespace-nowrap font-display text-[17vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.045]"
            >
                KRISHNAN
            </motion.div>
        </footer>
    );
}
