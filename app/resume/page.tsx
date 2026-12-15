"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    ArrowLeft,
    Printer,
    Mail,
    Phone,
    MapPin,
    Github,
    Linkedin,
    ExternalLink,
} from "lucide-react";
import {
    resumeProfile,
    coreCompetencies,
    experiences,
    projectsSummary,
    skillCategories,
    education,
} from "@/lib/resume-data";

export default function ResumePage() {
    return (
        <main className="min-h-screen bg-paper-2 print:bg-white">

            <div className="px-4 pb-24 pt-28 sm:pt-32 print:p-0">
                {/* Action Bar (hidden when printing) */}
                <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 no-print">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/70 py-2 pl-3 pr-4 text-sm font-medium text-neutral-700 backdrop-blur transition-colors hover:border-ink hover:text-ink"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Portfolio</span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <motion.button
                            type="button"
                            onClick={() => window.print()}
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            className="btn btn-primary h-11 px-5"
                        >
                            <Printer className="w-4 h-4" />
                            Print / Save PDF
                        </motion.button>
                    </div>
                </div>

                {/* Resume Paper Sheet */}
                <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-4xl rounded-3xl border border-line bg-white p-8 shadow-[0_30px_80px_-40px_rgba(14,14,16,0.25)] sm:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none"
                >
                    {/* Header */}
                    <header className="text-center border-b-2 border-neutral-950 pb-6 mb-6">
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950 mb-1.5">
                            {resumeProfile.name}
                        </h1>
                        <p className="text-sm sm:text-base font-semibold text-neutral-700 mb-3">
                            {resumeProfile.headline}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-neutral-600">
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-neutral-950" />
                                {resumeProfile.location}
                            </span>
                            <a
                                href={`mailto:${resumeProfile.email}`}
                                className="inline-flex items-center gap-1 hover:text-neutral-950 underline decoration-neutral-300 underline-offset-2"
                            >
                                <Mail className="w-3.5 h-3.5 text-neutral-950" />
                                {resumeProfile.email}
                            </a>
                            <a
                                href={`tel:+91${resumeProfile.phone}`}
                                className="inline-flex items-center gap-1 hover:text-neutral-950"
                            >
                                <Phone className="w-3.5 h-3.5 text-neutral-950" />
                                {resumeProfile.phone}
                            </a>
                            <a
                                href={resumeProfile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-neutral-950 underline decoration-neutral-300 underline-offset-2"
                            >
                                <Linkedin className="w-3.5 h-3.5 text-neutral-950" />
                                LinkedIn
                            </a>
                            <a
                                href={resumeProfile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-neutral-950 underline decoration-neutral-300 underline-offset-2"
                            >
                                <Github className="w-3.5 h-3.5 text-neutral-950" />
                                GitHub
                            </a>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-1 hover:text-neutral-950 underline decoration-neutral-300 underline-offset-2"
                            >
                                <ExternalLink className="w-3.5 h-3.5 text-neutral-950" />
                                Portfolio
                            </Link>
                        </div>
                    </header>

                    {/* Professional Summary */}
                    <section className="mb-6">
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-2.5">
                            Professional Summary
                        </h2>
                        <p className="text-sm text-neutral-700 leading-relaxed">
                            {resumeProfile.summary}
                        </p>
                    </section>

                    {/* Core Competencies */}
                    <section className="mb-6">
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-2.5">
                            Core Competencies
                        </h2>
                        <p className="text-sm text-neutral-800 font-medium leading-relaxed">
                            {coreCompetencies.join(" • ")}
                        </p>
                    </section>

                    {/* Experience */}
                    <section className="mb-6">
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-3">
                            Experience
                        </h2>
                        <div className="space-y-5">
                            {experiences.map((exp) => (
                                <div key={exp.company + exp.role}>
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="text-sm sm:text-base font-bold text-neutral-950">
                                            {exp.role} | {exp.company}
                                        </h3>
                                        <span className="text-xs font-mono font-semibold text-neutral-700">
                                            {exp.date}
                                        </span>
                                    </div>
                                    <p className="text-xs italic text-neutral-600 mb-2">
                                        {exp.subtitle}
                                    </p>
                                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                                        {exp.points.map((pt) => (
                                            <li key={pt.text}>{pt.text}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects */}
                    <section className="mb-6">
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-3">
                            Projects
                        </h2>
                        <div className="space-y-4">
                            {projectsSummary.map((proj) => (
                                <div key={proj.title}>
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                                        <h3 className="text-sm sm:text-base font-bold text-neutral-950">
                                            {proj.title} | {proj.role}
                                        </h3>
                                        <div className="flex items-center gap-3 text-xs font-mono">
                                            <a
                                                href={proj.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="underline text-neutral-800 hover:text-neutral-950"
                                            >
                                                Live Demo
                                            </a>
                                            <a
                                                href={proj.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="underline text-neutral-800 hover:text-neutral-950"
                                            >
                                                GitHub
                                            </a>
                                        </div>
                                    </div>
                                    <p className="text-xs text-neutral-700 mb-1.5">
                                        <strong className="text-neutral-950">Tech Stack:</strong>{" "}
                                        {proj.techStack.join(", ")}
                                    </p>
                                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                                        {proj.bullets.map((b) => (
                                            <li key={b}>{b}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Technical Skills */}
                    <section className="mb-6">
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-2.5">
                            Technical Skills
                        </h2>
                        <div className="space-y-1.5 text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                            {skillCategories.map((cat) => (
                                <p key={cat.id}>
                                    <strong className="text-neutral-950">{cat.title}:</strong>{" "}
                                    {cat.skills.join(", ")}
                                </p>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section>
                        <h2 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent print:text-black border-b border-line pb-1 mb-2.5">
                            Education
                        </h2>
                        <p className="text-sm font-bold text-neutral-950">{education.degree}</p>
                        <p className="text-xs text-neutral-600">{education.institution}</p>
                    </section>
                </motion.article>
            </div>
        </main>
    );
}
