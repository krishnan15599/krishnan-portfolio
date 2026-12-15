"use client";

import { motion } from "framer-motion";
import { CreditCard, Cpu, GraduationCap, Layers, Server, Wrench, type LucideIcon } from "lucide-react";
import { education, skillCategories } from "@/lib/resume-data";
import { cn } from "@/lib/utils";
import { popIn, staggerParent } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const categoryMeta: Record<string, { icon: LucideIcon; wide: boolean }> = {
    frontend: { icon: Layers, wide: true },
    platforms: { icon: CreditCard, wide: false },
    backend: { icon: Server, wide: true },
    tools: { icon: Wrench, wide: false },
    engineering: { icon: Cpu, wide: true },
};

const order = ["frontend", "platforms", "backend", "tools", "engineering"];

/** Skills used daily in production, highlighted for quick scanning. */
const coreSkills = new Set([
    "Angular (19)",
    "TypeScript",
    "React",
    "RxJS",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Socket.IO",
    "WebRTC",
    "Gemini API",
    "Razorpay",
    "WhatsApp Business",
    "Git",
]);

export function Skills() {
    const groups = order
        .map((id) => skillCategories.find((c) => c.id === id))
        .filter((c): c is (typeof skillCategories)[number] => Boolean(c));

    return (
        <section id="skills" className="relative border-t border-line bg-paper-2/70 py-28 md:py-36">
            <div className="container-page">
                <SectionHeading
                    index="04"
                    label="Skills"
                    lines={[
                        "The toolkit behind",
                        <>
                            the <span className="serif-accent">work</span>.
                        </>,
                    ]}
                    description={
                        <>
                            Full-stack across Angular 19, React, real-time WebRTC/Socket.IO systems,
                            Node.js/PostgreSQL backends and AI integrations.{" "}
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-neutral-500">
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-ink" /> = used daily
                            </span>
                        </>
                    }
                />

                <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
                    {groups.map((group) => {
                        const meta = categoryMeta[group.id];
                        const Icon = meta?.icon ?? Layers;
                        return (
                            <StaggerItem key={group.id} className={cn(meta?.wide && "lg:col-span-2")}>
                                <SpotlightCard className="card h-full p-6 transition-[border-color,box-shadow] duration-500 hover:border-accent/30 hover:shadow-[0_24px_60px_-30px_rgba(43,78,255,0.3)] sm:p-7">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                                                <Icon className="h-5 w-5" />
                                            </span>
                                            <h3 className="font-display text-lg font-semibold tracking-tight">
                                                {group.title}
                                            </h3>
                                        </div>
                                        <span className="font-mono text-xs text-neutral-500">
                                            {String(group.skills.length).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <motion.ul
                                        variants={staggerParent(0.02, 0.15)}
                                        initial="hidden"
                                        whileInView="show"
                                        viewport={{ once: true }}
                                        className="mt-6 flex flex-wrap gap-1.5"
                                    >
                                        {group.skills.map((skill) => {
                                            const core = coreSkills.has(skill);
                                            return (
                                                <motion.li
                                                    key={skill}
                                                    variants={popIn}
                                                    className={cn(
                                                        "cursor-default rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-300",
                                                        core
                                                            ? "border-ink bg-ink text-paper hover:border-accent hover:bg-accent"
                                                            : "border-line bg-paper text-neutral-700 hover:border-ink hover:text-ink"
                                                    )}
                                                >
                                                    {skill}
                                                </motion.li>
                                            );
                                        })}
                                    </motion.ul>
                                </SpotlightCard>
                            </StaggerItem>
                        );
                    })}

                    <StaggerItem>
                        <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-paper sm:p-7">
                            <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-accent/40 blur-3xl" />
                            <div className="flex items-center justify-between">
                                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-accent-light">
                                    <GraduationCap className="h-5 w-5" />
                                </span>
                                <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/80">
                                    {education.badge}
                                </span>
                            </div>
                            <div className="mt-10">
                                <div className="eyebrow text-white/50">Education</div>
                                <div className="mt-2 font-display text-lg font-semibold leading-snug">
                                    {education.degree}
                                </div>
                                <div className="mt-1 text-sm text-white/65">{education.institution}</div>
                            </div>
                        </div>
                    </StaggerItem>
                </Stagger>
            </div>
        </section>
    );
}
