"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/lib/projects-data";
import { resumeProfile } from "@/lib/resume-data";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { InlineCode } from "@/components/ui/InlineCode";
import { AutoplayVideo, VideoBadge } from "@/components/ui/AutoplayVideo";

function ProjectShowcase({ project, flip }: { project: Project; flip: boolean }) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const imageY = useTransform(scrollYProgress, [0, 1], ["7%", "-7%"]);

    return (
        <article ref={ref} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
                initial={{ clipPath: "inset(10% 10% 10% 10% round 32px)", opacity: 0 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 1.2, ease: EASE }}
                className={cn("lg:col-span-7", flip && "lg:order-2")}
            >
                <Link
                    href={`/${project.slug}`}
                    aria-label={`Read the ${project.name} case study`}
                    className={cn(
                        "group relative block overflow-hidden rounded-[32px] bg-gradient-to-br px-5 py-10 sm:px-10 sm:py-14",
                        project.tint
                    )}
                >
                    <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
                    <motion.div style={{ y: imageY }} className="relative">
                        <BrowserFrame
                            url={project.host}
                            badge={<VideoBadge />}
                            className="transition-transform duration-700 ease-out-expo group-hover:-rotate-[0.6deg] group-hover:scale-[1.025]"
                        >
                            <AutoplayVideo
                                src={project.video.src}
                                poster={project.video.poster}
                                label={`${project.name} product walkthrough`}
                            />
                        </BrowserFrame>
                    </motion.div>
                    <span className="absolute bottom-5 right-5 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper opacity-0 shadow-lg transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        View case study <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                </Link>
            </motion.div>

            <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")}>
                <div className="eyebrow flex items-center gap-3">
                    <span className="text-accent">{project.index}</span>
                    <span className="h-px w-8 bg-current opacity-40" />
                    <span>{project.role}</span>
                </div>
                <h3 className="mt-5 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                    {project.name}
                </h3>
                <p className="mt-2 font-serif text-xl italic text-neutral-600 sm:text-2xl">{project.tagline}</p>
                <p className="mt-6 leading-relaxed text-neutral-600">{project.summary}</p>

                <ul className="mt-6 space-y-3">
                    {project.highlights.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-700">
                            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>
                                <InlineCode text={item} />
                            </span>
                        </li>
                    ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 7).map((tech) => (
                        <span key={tech} className="chip font-mono text-[11px]">
                            {tech}
                        </span>
                    ))}
                    {project.stack.length > 7 && (
                        <span className="chip font-mono text-[11px] text-neutral-500">
                            +{project.stack.length - 7} more
                        </span>
                    )}
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                    <Link href={`/${project.slug}`} className="btn btn-primary group">
                        Case study
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline group"
                    >
                        Live demo
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} source code on GitHub`}
                        className="btn-icon"
                    >
                        <Github className="h-[18px] w-[18px]" />
                    </a>
                </div>
            </Reveal>
        </article>
    );
}

export function Projects() {
    return (
        <section id="work" className="relative border-t border-line py-28 md:py-36">
            <div className="container-page">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <SectionHeading
                        index="03"
                        label="Selected work"
                        lines={[
                            "Things I've built,",
                            <>
                                from <span className="serif-accent">schema</span> to ship.
                            </>,
                        ]}
                        className="mb-0 md:mb-0"
                    />
                    <Reveal delay={0.2} className="shrink-0 md:mb-3">
                        <a
                            href={resumeProfile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline group"
                        >
                            <Github className="h-4 w-4" />
                            More on GitHub
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </Reveal>
                </div>

                <div className="mt-16 space-y-28 md:mt-24 md:space-y-40">
                    {projects.map((project, i) => (
                        <ProjectShowcase key={project.slug} project={project} flip={i % 2 === 1} />
                    ))}
                </div>
            </div>
        </section>
    );
}
