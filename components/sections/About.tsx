"use client";

import { motion } from "framer-motion";
import { Radio, Sparkles, Wallet, Workflow } from "lucide-react";
import { coreCompetencies } from "@/lib/resume-data";
import { popIn, staggerParent } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const pillars = [
    {
        icon: Workflow,
        title: "Omnichannel automation",
        desc: "Visual flow builders for WhatsApp, RCS, Meta Flows and IVR, DLT-compliant SMS, and scheduled campaign orchestration.",
    },
    {
        icon: Radio,
        title: "Real-time comms & voice",
        desc: "WebSocket inbox for WhatsApp, RCS and Instagram with IndexedDB caching and an offline outbox, plus WebRTC, SIP.js and Plivo calling.",
    },
    {
        icon: Wallet,
        title: "Billing & white-label SaaS",
        desc: "End-to-end Razorpay wallets, subscriptions and GST invoicing, collections recovery, and white-label partner portals.",
    },
    {
        icon: Sparkles,
        title: "AI & multi-tenant systems",
        desc: "Node.js, Express, PostgreSQL and Socket.IO backends, plus Gemini API and ElevenLabs conversational AI integrations.",
    },
];

export function About() {
    return (
        <section id="about" className="relative py-28 md:py-36">
            <div className="container-page">
                <SectionHeading
                    index="01"
                    label="About"
                    lines={[
                        "Turning complex SaaS workflows",
                        <>
                            into <span className="serif-accent">fast, reliable</span> products.
                        </>,
                    ]}
                />

                <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <Reveal className="space-y-5 text-base leading-relaxed text-neutral-600 md:text-[17px]">
                            <p>
                                I&apos;m a Software Engineer with{" "}
                                <strong className="font-semibold text-ink">3+ years</strong> of experience
                                building enterprise SaaS, CRM and omnichannel communication platforms, with
                                deep expertise in{" "}
                                <strong className="font-semibold text-ink">
                                    Angular 19, TypeScript, RxJS and React
                                </strong>
                                .
                            </p>
                            <p>
                                At MsgKart I&apos;ve shipped production Campaign Management, Wallet/Billing,
                                Real-Time Chat, Calling, Collections and white-label Partner portals for
                                WhatsApp, RCS, SMS, Email and Voice, from requirement analysis through
                                deployment.
                            </p>
                            <p>
                                On the backend, I built a multi-tenant{" "}
                                <strong className="font-semibold text-ink">Delivery CRM</strong> with Node.js,
                                Express, PostgreSQL and Socket.IO, and AI tools on the{" "}
                                <strong className="font-semibold text-ink">Gemini API and ElevenLabs</strong>.
                            </p>
                        </Reveal>

                        <Reveal delay={0.1} className="mt-10">
                            <h3 className="eyebrow mb-4">Core competencies</h3>
                            <motion.ul
                                variants={staggerParent(0.035)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="flex flex-wrap gap-2"
                            >
                                {coreCompetencies.map((item) => (
                                    <motion.li key={item} variants={popIn} className="chip cursor-default transition-colors duration-300 hover:border-accent hover:text-accent">
                                        {item}
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </Reveal>
                    </div>

                    <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7" stagger={0.1}>
                        {pillars.map((pillar, i) => (
                            <StaggerItem key={pillar.title}>
                                <SpotlightCard className="card h-full p-7 transition-[border-color,transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_60px_-30px_rgba(43,78,255,0.35)]">
                                    <div className="flex items-start justify-between">
                                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                                            <pillar.icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-mono text-xs text-neutral-400">0{i + 1}</span>
                                    </div>
                                    <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                                        {pillar.desc}
                                    </p>
                                </SpotlightCard>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </div>
        </section>
    );
}
