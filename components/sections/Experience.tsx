"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, Globe, MapPin } from "lucide-react";
import { experiences, msgkartApps, type ExperienceItem } from "@/lib/resume-data";
import { cn } from "@/lib/utils";
import { EASE, SPRING } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const categories = ["All", "CRM & Real-Time", "Portals & Billing", "Platform & Docs"] as const;
type Category = (typeof categories)[number];

const stacks: Record<string, string[]> = {
    MsgKart: ["Angular 19", "React", "TypeScript", "RxJS", "WebSocket", "WebRTC", "Razorpay", "Docusaurus"],
    Propass: ["React", "Material UI", "Bootstrap", "REST APIs"],
    "Tech Mahindra": ["Azure", "AWS", "Terraform", "JIRA"],
};

const COLLAPSED_COUNT = 5;

function AppSuite() {
    const [activeId, setActiveId] = useState(msgkartApps[0].id);
    const app = msgkartApps.find((a) => a.id === activeId) ?? msgkartApps[0];

    return (
        <div className="mt-8 rounded-2xl border border-line bg-paper p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">MsgKart production suite · 4 apps</span>
                <span className="text-xs text-neutral-500">Select an app</span>
            </div>

            <div className="flex flex-wrap gap-1">
                {msgkartApps.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveId(item.id)}
                            aria-pressed={isActive}
                            className={cn(
                                "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300",
                                isActive ? "text-white" : "text-neutral-600 hover:bg-black/[0.04] hover:text-ink"
                            )}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="app-suite-pill"
                                    transition={SPRING}
                                    className="absolute inset-0 rounded-full bg-accent"
                                />
                            )}
                            <span className="relative">{item.name}</span>
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={app.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="mt-3 rounded-xl border border-line bg-white p-4 sm:p-5"
                    aria-live="polite"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold">{app.name}</span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
                            <Globe className="h-3 w-3" />
                            {app.host}
                        </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{app.summary}</p>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function Contributions({ exp }: { exp: ExperienceItem }) {
    const [category, setCategory] = useState<Category>("All");
    const [expanded, setExpanded] = useState(false);

    const filtered =
        exp.hasEcosystem && category !== "All"
            ? exp.points.filter((p) => p.category === category)
            : exp.points;
    const canCollapse = filtered.length > COLLAPSED_COUNT;
    const visible = canCollapse && !expanded ? filtered.slice(0, COLLAPSED_COUNT) : filtered;

    return (
        <div className="mt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h4 className="eyebrow">Key contributions ({filtered.length})</h4>
                {exp.hasEcosystem && (
                    <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
                        {categories.map((cat) => {
                            const isActive = cat === category;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    aria-pressed={isActive}
                                    className={cn(
                                        "relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300",
                                        isActive ? "text-paper" : "text-neutral-600 hover:text-ink"
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="contrib-pill"
                                            transition={SPRING}
                                            className="absolute inset-0 rounded-full bg-ink"
                                        />
                                    )}
                                    <span className="relative">{cat}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            <ul className="space-y-1">
                <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((point, j) => (
                        <motion.li
                            key={point.text}
                            layout
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0, transition: { delay: j * 0.03, duration: 0.35, ease: EASE } }}
                            exit={{ opacity: 0, x: -12, transition: { duration: 0.2 } }}
                            className="group/item flex gap-4 rounded-xl px-3 py-3 transition-colors duration-300 hover:bg-paper"
                        >
                            <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-300 transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-accent" />
                            <span className="text-[15px] leading-relaxed text-neutral-600 transition-colors group-hover/item:text-ink">
                                {point.text}
                            </span>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>

            {canCollapse && (
                <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                    {expanded ? "Show less" : `Show all ${filtered.length} contributions`}
                    <ChevronDown
                        className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")}
                    />
                </button>
            )}
        </div>
    );
}

export function Experience() {
    const [active, setActive] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const exp = experiences[active];

    const handleKeyDown = (e: React.KeyboardEvent) => {
        const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
        if (!keys.includes(e.key)) return;
        e.preventDefault();
        const last = experiences.length - 1;
        let next = active;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = last;
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <section id="experience" className="relative border-t border-line bg-paper-2/70 py-28 md:py-36">
            <div className="container-page">
                <SectionHeading
                    index="02"
                    label="Experience"
                    lines={[
                        "Where I've been",
                        <>
                            shipping <span className="serif-accent">production</span> code.
                        </>,
                    ]}
                    description="3+ years across enterprise SaaS platforms, real-time omnichannel suites, release engineering and consumer ticketing apps."
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                    {/* Tab list */}
                    <Reveal className="min-w-0 lg:col-span-4">
                        <div
                            role="tablist"
                            aria-label="Companies"
                            aria-orientation="vertical"
                            onKeyDown={handleKeyDown}
                            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
                        >
                            {experiences.map((item, i) => {
                                const selected = i === active;
                                return (
                                    <button
                                        key={item.company}
                                        ref={(el) => {
                                            tabRefs.current[i] = el;
                                        }}
                                        type="button"
                                        role="tab"
                                        id={`exp-tab-${i}`}
                                        aria-selected={selected}
                                        aria-controls="exp-panel"
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => setActive(i)}
                                        className={cn(
                                            "relative min-w-[220px] shrink-0 rounded-2xl p-5 text-left transition-colors duration-300 lg:min-w-0",
                                            selected ? "text-paper" : "text-ink hover:bg-black/[0.04]"
                                        )}
                                    >
                                        {selected && (
                                            <motion.span
                                                layoutId="exp-tab"
                                                transition={SPRING}
                                                className="absolute inset-0 rounded-2xl bg-ink shadow-[0_20px_40px_-20px_rgba(14,14,16,0.5)]"
                                            />
                                        )}
                                        <span className="relative block">
                                            <span className="flex items-center justify-between gap-3">
                                                <span
                                                    className={cn(
                                                        "font-mono text-[11px] uppercase tracking-[0.14em]",
                                                        selected ? "text-white/60" : "text-neutral-500"
                                                    )}
                                                >
                                                    {item.date}
                                                </span>
                                                {i === 0 && (
                                                    <span
                                                        className={cn(
                                                            "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                                                            selected ? "bg-accent text-white" : "bg-accent-soft text-accent"
                                                        )}
                                                    >
                                                        Now
                                                    </span>
                                                )}
                                            </span>
                                            <span className="mt-2 block font-display text-xl font-semibold tracking-tight">
                                                {item.company}
                                            </span>
                                            <span
                                                className={cn(
                                                    "block text-sm",
                                                    selected ? "text-white/70" : "text-neutral-600"
                                                )}
                                            >
                                                {item.role}
                                            </span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Panel */}
                    <div className="min-w-0 lg:col-span-8">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={exp.company}
                                id="exp-panel"
                                role="tabpanel"
                                aria-labelledby={`exp-tab-${active}`}
                                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                                transition={{ duration: 0.45, ease: EASE }}
                                className="card p-6 sm:p-10"
                            >
                                <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                                            {exp.role} <span className="text-accent">@ {exp.company}</span>
                                        </h3>
                                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
                                            {exp.subtitle}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-neutral-600 sm:flex-col sm:items-end">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {exp.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {exp.location}
                                        </span>
                                    </div>
                                </div>

                                {stacks[exp.company] && (
                                    <div className="mt-6 flex flex-wrap gap-1.5">
                                        {stacks[exp.company].map((tech) => (
                                            <span key={tech} className="chip bg-paper font-mono text-[11px]">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {exp.hasEcosystem && <AppSuite />}

                                <Contributions exp={exp} />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
