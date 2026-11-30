"use client";

import { motion } from "framer-motion";
import { Code2, Server, Layers, Wrench, GraduationCap } from "lucide-react";

const skillGroups = [
    {
        title: "Frontend Engineering",
        icon: Layers,
        accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
        skills: [
            "Angular (19)",
            "TypeScript",
            "JavaScript (ES6+)",
            "React",
            "Next.js",
            "RxJS",
            "Tailwind CSS",
            "Material UI",
            "Angular Material",
            "TanStack Query",
            "Bootstrap",
            "HTML5 / CSS3 / SCSS",
        ],
    },
    {
        title: "Backend & Real-Time",
        icon: Server,
        accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        skills: [
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Supabase",
            "REST APIs",
            "JWT",
            "Socket.IO",
            "Web Push",
            "WebSocket",
            "WebRTC",
            "SIP.js",
            "Plivo SDK",
            "AWS Cognito",
            "Firebase Cloud Messaging",
        ],
    },
    {
        title: "Platforms & Architecture",
        icon: Code2,
        accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
        skills: [
            "Razorpay",
            "SaaS & CRM",
            "Zoho Integrations",
            "WhatsApp Business & RCS",
            "SMS & Voice",
            "Micro-frontend / iframe (postMessage)",
            "White-label Theming",
            "Role-Based UI Access",
            "Vercel & Render",
        ],
    },
    {
        title: "Engineering & Process",
        icon: Wrench,
        accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
        skills: [
            "Reusable Component Architecture",
            "Performance Optimization",
            "Root-Cause Analysis",
            "Requirement Analysis",
            "UI Accessibility (WCAG)",
            "Git",
            "JIRA",
            "Figma",
            "Agile / Scrum",
            "NgRx (Learning)",
        ],
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-28 relative overflow-hidden border-t border-white/5">
            <div className="max-w-6xl mx-auto px-4">
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle text-xs font-mono text-cyan-400 mb-4"
                    >
                        <Code2 className="w-3.5 h-3.5" />
                        TECHNICAL SKILLS
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black mb-4 text-white"
                    >
                        Tech Stack &amp; <span className="text-gradient-accent">Competencies</span>
                    </motion.h2>
                    <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
                        Full-stack capabilities spanning modern Angular &amp; React frontends, real-time WebRTC/Socket.IO systems, and Node.js/PostgreSQL backends.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillGroups.map((group, i) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ delay: i * 0.08 }}
                            className="p-7 rounded-3xl glass hover:border-cyan-500/30 transition-all group"
                        >
                            <div className="flex items-center gap-3.5 mb-6">
                                <div className={`p-3 rounded-2xl border ${group.accent}`}>
                                    <group.icon className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold text-xl text-white">
                                    {group.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <motion.span
                                        key={skill}
                                        whileHover={{ y: -2, scale: 1.03 }}
                                        className="px-3 py-1.5 rounded-xl bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/30 text-xs font-mono transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Education Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-8 p-6 rounded-3xl glass-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-base font-bold text-white">
                                Bachelor of Engineering — Computer Science &amp; Engineering
                            </div>
                            <div className="text-sm text-slate-400">
                                Sri Ramakrishna Engineering College, Coimbatore
                            </div>
                        </div>
                    </div>
                    <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 self-start sm:self-auto">
                        B.E. CSE
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
