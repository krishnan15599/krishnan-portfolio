"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    type MotionValue,
} from "framer-motion";
import { ArrowRight, FileText, GitPullRequest, Github, Layers, Linkedin, Mail } from "lucide-react";
import { resumeProfile } from "@/lib/resume-data";
import { EASE } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";
import { Counter } from "@/components/ui/Counter";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

const rotatingWords = ["real-time", "omnichannel", "AI-powered", "multi-tenant"];

const stats = [
    { to: 3, suffix: "+", label: "Years building production SaaS" },
    { to: 350, prefix: "~", label: "Feature PRs merged as release owner" },
    { to: 4, label: "Production apps in the MsgKart suite" },
    { to: 5, label: "Channels: WhatsApp, RCS, SMS, Email, Voice" },
];

const marqueeItems = [
    "Angular 19",
    "React 19",
    "TypeScript",
    "RxJS",
    "Next.js",
    "Node.js",
    "Express 5",
    "PostgreSQL",
    "Supabase",
    "Socket.IO",
    "WebRTC",
    "SIP.js",
    "Razorpay",
    "Gemini API",
    "ElevenLabs",
    "Playwright",
];

function MaskLine({
    children,
    delay,
    className = "",
}: {
    children: React.ReactNode;
    delay: number;
    className?: string;
}) {
    return (
        <span className={`-mb-[0.12em] block overflow-hidden pb-[0.12em] pr-[0.1em] ${className}`}>
            <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: EASE, delay }}
            >
                {children}
            </motion.span>
        </span>
    );
}

function RotatingWord() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setIndex((i) => (i + 1) % rotatingWords.length), 2600);
        return () => clearInterval(timer);
    }, []);

    return (
        <span className="relative inline-block pr-[0.12em]">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={rotatingWords[index]}
                    initial={{ y: "45%", opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-45%", opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="serif-accent inline-block text-[1.08em]"
                >
                    {rotatingWords[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

function FloatingChip({
    children,
    className,
    x,
    y,
    delay,
}: {
    children: React.ReactNode;
    className: string;
    x: MotionValue<number>;
    y: MotionValue<number>;
    delay: number;
}) {
    return (
        <motion.div style={{ x, y }} className={`absolute z-20 ${className}`}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay }}
            >
                <div
                    className="flex animate-float items-center gap-2.5 rounded-2xl border border-black/5 bg-white/90 py-2 pl-2 pr-3.5 text-xs font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(14,14,16,0.35)] backdrop-blur"
                    style={{ animationDelay: `${-delay * 3}s` }}
                >
                    {children}
                </div>
            </motion.div>
        </motion.div>
    );
}

function HeroVisual() {
    const ref = useRef<HTMLDivElement>(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 90, damping: 18 });
    const sy = useSpring(my, { stiffness: 90, damping: 18 });

    const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
    const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
    const backX = useTransform(sx, [-0.5, 0.5], [16, -16]);
    const backY = useTransform(sy, [-0.5, 0.5], [12, -12]);
    const frontX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
    const frontY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
    const chipX = useTransform(sx, [-0.5, 0.5], [-28, 28]);
    const chipY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const reset = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <div
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={reset}
            className="relative mx-auto h-[300px] w-full max-w-[560px] [perspective:1400px] sm:h-[420px] lg:h-[460px]"
        >
            <motion.div
                style={{ rotateX, rotateY }}
                className="relative h-full w-full [transform-style:preserve-3d]"
            >
                {/* Back screenshot */}
                <motion.div
                    initial={{ opacity: 0, y: 60, rotate: 10 }}
                    animate={{ opacity: 1, y: 0, rotate: 5 }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
                    className="absolute right-0 top-0 w-[80%]"
                >
                    <motion.div style={{ x: backX, y: backY }}>
                        <BrowserFrame
                            src="/assets/sqlscope/workspace.png"
                            alt="SQLScope SQL workspace"
                            url="sqlscope.vercel.app"
                            sizes="(min-width: 1024px) 440px, 80vw"
                            preload
                        />
                    </motion.div>
                </motion.div>

                {/* Front screenshot */}
                <motion.div
                    initial={{ opacity: 0, y: 80, rotate: -8 }}
                    animate={{ opacity: 1, y: 0, rotate: -4 }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
                    className="absolute bottom-0 left-0 w-[82%]"
                >
                    <motion.div style={{ x: frontX, y: frontY }}>
                        <BrowserFrame
                            src="/assets/delivery-crm/dashboard.png"
                            alt="Delivery CRM operations dashboard"
                            url="delivery-crm-eight.vercel.app"
                            sizes="(min-width: 1024px) 460px, 82vw"
                            preload
                        />
                    </motion.div>
                </motion.div>
            </motion.div>

            <FloatingChip x={chipX} y={chipY} delay={0.9} className="-left-2 top-6 sm:-left-6 sm:top-10">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-white">
                    <GitPullRequest className="h-4 w-4" />
                </span>
                <span>
                    ~350 PRs shipped
                    <span className="block text-[10.5px] font-medium text-neutral-500">as release owner</span>
                </span>
            </FloatingChip>

            <FloatingChip x={chipX} y={chipY} delay={1.05} className="-right-1 bottom-24 sm:-right-4 sm:bottom-32">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink text-white">
                    <Layers className="h-4 w-4" />
                </span>
                <span>
                    Angular 16 → 19
                    <span className="block text-[10.5px] font-medium text-neutral-500">Signals & standalone</span>
                </span>
            </FloatingChip>

            <FloatingChip x={chipX} y={chipY} delay={1.2} className="bottom-[-14px] right-10 hidden sm:block">
                <span className="relative ml-1 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Socket.IO · WebRTC live
            </FloatingChip>
        </div>
    );
}

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-40">
            {/* Background */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                <div className="bg-grid mask-radial absolute inset-0" />
                <div className="absolute -right-40 -top-48 h-[620px] w-[620px] animate-blob rounded-full bg-accent/[0.16] blur-[120px]" />
                <div
                    className="absolute -left-40 top-56 h-[460px] w-[460px] animate-blob rounded-full bg-[#ffb48a]/[0.28] blur-[120px]"
                    style={{ animationDelay: "-7s" }}
                />
            </div>

            <div className="container-page grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.7, ease: EASE }}
                        className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-1.5 pl-2.5 pr-4 text-[13px] font-medium text-neutral-700 backdrop-blur"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>
                        Open to Software Engineering roles · {resumeProfile.location.split(",")[0]}
                    </motion.div>

                    <h1 className="mt-8 font-display text-[2.6rem] font-semibold leading-[1] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[4.25rem] xl:text-[4.9rem]">
                        <span className="sr-only">
                            Hi, I&apos;m Krishnan. I build real-time, omnichannel, AI-powered SaaS products.
                        </span>
                        <span aria-hidden>
                            <MaskLine delay={0.1}>Hi, I&apos;m Krishnan.</MaskLine>
                            <MaskLine delay={0.2} className="sm:whitespace-nowrap">
                                I build <br className="sm:hidden" />
                                <RotatingWord />
                            </MaskLine>
                            <MaskLine delay={0.3}>SaaS products.</MaskLine>
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
                        className="mt-8 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg"
                    >
                        Software Engineer with <strong className="font-semibold text-ink">3+ years</strong>{" "}
                        shipping enterprise CRM and omnichannel platforms across WhatsApp, RCS, SMS, Email
                        &amp; Voice, using <strong className="font-semibold text-ink">Angular 19, React,
                        TypeScript</strong> and <strong className="font-semibold text-ink">Node.js</strong>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
                        className="mt-10 flex flex-wrap items-center gap-3"
                    >
                        <Magnetic>
                            <a href="#work" className="btn btn-primary group h-13 px-7">
                                View my work
                                <span className="relative h-4 w-4 overflow-hidden">
                                    <ArrowRight className="absolute h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5" />
                                    <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
                                </span>
                            </a>
                        </Magnetic>
                        <Link href="/resume" className="btn btn-outline h-13 px-6">
                            <FileText className="h-4 w-4" />
                            Resume
                        </Link>
                        <div className="flex items-center gap-2 sm:ml-1">
                            <a
                                href={resumeProfile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                                className="btn-icon"
                            >
                                <Github className="h-[18px] w-[18px]" />
                            </a>
                            <a
                                href={resumeProfile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn profile"
                                className="btn-icon"
                            >
                                <Linkedin className="h-[18px] w-[18px]" />
                            </a>
                            <a href={`mailto:${resumeProfile.email}`} aria-label="Send an email" className="btn-icon">
                                <Mail className="h-[18px] w-[18px]" />
                            </a>
                        </div>
                    </motion.div>
                </div>

                <div className="lg:col-span-5">
                    <HeroVisual />
                </div>
            </div>

            {/* Stats */}
            <div className="container-page mt-20 lg:mt-24">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: EASE, delay: 0.1 * i }}
                            className="border-t border-ink/15 pt-5"
                        >
                            <dt className="sr-only">{stat.label}</dt>
                            <dd className="font-display text-5xl font-semibold tracking-[-0.04em] text-ink md:text-6xl">
                                <Counter to={stat.to} prefix={stat.prefix} suffix={stat.suffix} />
                            </dd>
                            <dd aria-hidden className="mt-2 max-w-[14rem] text-sm leading-snug text-neutral-600">
                                {stat.label}
                            </dd>
                        </motion.div>
                    ))}
                </dl>
            </div>

            {/* Tech marquee */}
            <div className="mask-fade-x mt-20 overflow-hidden border-y border-line py-6 lg:mt-24">
                <div className="marquee-track flex w-max animate-marquee items-center">
                    {[...marqueeItems, ...marqueeItems].map((tech, i) => (
                        <div key={`${tech}-${i}`} aria-hidden={i >= marqueeItems.length} className="flex shrink-0 items-center">
                            <span className="px-7 font-display text-2xl font-medium tracking-tight text-neutral-500 transition-colors duration-300 hover:text-ink md:text-3xl">
                                {tech}
                            </span>
                            <span className="text-lg text-accent">✦</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
