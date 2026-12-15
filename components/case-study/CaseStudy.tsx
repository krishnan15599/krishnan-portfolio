"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform, type PanInfo } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Github,
    X,
} from "lucide-react";
import { getProject, projects, type ProjectSlug, type Shot } from "@/lib/projects-data";
import { cn } from "@/lib/utils";
import { EASE, SLIDE_EASE, slideVariants } from "@/lib/motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Pipeline } from "@/components/ui/Pipeline";
import { InlineCode } from "@/components/ui/InlineCode";
import { AutoplayVideo, VideoBadge } from "@/components/ui/AutoplayVideo";
import { ShotCarousel } from "@/components/ui/ShotCarousel";

function Lightbox({
    shots,
    index,
    direction,
    onClose,
    onStep,
}: {
    shots: Shot[];
    index: number;
    direction: number;
    onClose: () => void;
    onStep: (dir: number) => void;
}) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const shot = shots[index];
    const many = shots.length > 1;

    useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
            previouslyFocused?.focus();
        };
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onStep(1);
            if (e.key === "ArrowLeft") onStep(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose, onStep]);

    const onDragEnd = (_: unknown, info: PanInfo) => {
        const power = Math.abs(info.offset.x) * info.velocity.x;
        if (power < -6000 || info.offset.x < -110) onStep(1);
        else if (power > 6000 || info.offset.x > 110) onStep(-1);
    };

    return (
        <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={shot.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink/92 p-4 backdrop-blur-md sm:p-10"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.5, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
                style={{ maxWidth: "min(72rem, calc((100svh - 10rem) * 1.6))" }}
                className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink shadow-2xl ring-1 ring-white/10"
            >
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={index}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.65, ease: SLIDE_EASE }}
                        drag={many ? "x" : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        onDragEnd={onDragEnd}
                        className="absolute inset-0 touch-pan-y"
                    >
                        <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            draggable={false}
                            sizes="(min-width: 1200px) 1152px, 100vw"
                            className="pointer-events-none select-none object-contain"
                        />
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            <div className="mt-5 flex items-center gap-4 text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
                {many && (
                    <button
                        type="button"
                        onClick={() => onStep(-1)}
                        aria-label="Previous screenshot"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-ink"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                )}
                <span className="min-w-0 text-center">
                    {shot.caption}
                    <span className="ml-2 font-mono text-xs text-white/50">
                        {index + 1}/{shots.length}
                    </span>
                </span>
                {many && (
                    <button
                        type="button"
                        onClick={() => onStep(1)}
                        aria-label="Next screenshot"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-ink"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                )}
            </div>

            <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform hover:rotate-90 sm:right-8 sm:top-8"
            >
                <X className="h-5 w-5" />
            </button>
        </motion.div>
    );
}

export function CaseStudy({ slug }: { slug: ProjectSlug }) {
    const project = getProject(slug);
    const { caseStudy } = project;
    const nextProject = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

    const shots = [project.cover, ...caseStudy.gallery];
    const shotCount = shots.length;
    const [lightbox, setLightbox] = useState<{ index: number; dir: number } | null>(null);
    const openLightbox = useCallback((index: number) => setLightbox({ index, dir: 0 }), [setLightbox]);
    const closeLightbox = useCallback(() => setLightbox(null), [setLightbox]);
    const stepLightbox = useCallback(
        (dir: number) => setLightbox((current) => current && { index: (current.index + dir + shotCount) % shotCount, dir }),
        [setLightbox, shotCount]
    );

    const coverRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: coverRef, offset: ["start end", "center center"] });
    const coverScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
    const coverRotate = useTransform(scrollYProgress, [0, 1], [6, 0]);

    const meta = [
        { label: "Role", value: project.role },
        { label: "Type", value: "Full-stack product" },
        { label: "Deployed on", value: project.deployment },
    ];

    return (
        <main>
            {/* Header */}
            <header className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                    <div className="bg-grid mask-radial absolute inset-0" />
                    <div className="absolute -right-40 -top-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/[0.14] blur-[120px]" />
                </div>

                <div className="container-page">
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                    >
                        <Link
                            href="/#work"
                            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/70 py-2 pl-3 pr-4 text-sm font-medium text-neutral-700 backdrop-blur transition-colors hover:border-ink hover:text-ink"
                        >
                            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                            All projects
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
                        className="eyebrow mt-12 flex items-center gap-3"
                    >
                        <span className="text-accent">Case study · {project.index}</span>
                    </motion.div>

                    <h1 className="mt-5 font-display text-6xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-9xl">
                        <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                            <motion.span
                                className="block"
                                initial={{ y: "110%" }}
                                animate={{ y: "0%" }}
                                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                            >
                                {project.name}
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
                        className="mt-5 max-w-3xl font-serif text-2xl italic leading-snug text-neutral-600 sm:text-3xl"
                    >
                        {project.tagline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
                        className="mt-12 grid gap-8 border-t border-ink/10 pt-8 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {meta.map((item) => (
                            <div key={item.label}>
                                <div className="eyebrow">{item.label}</div>
                                <div className="mt-2 font-medium">{item.value}</div>
                            </div>
                        ))}
                        <div className="flex flex-wrap items-start gap-2 lg:justify-end">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary group h-11 px-5"
                            >
                                Live demo
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline h-11 px-5"
                            >
                                <Github className="h-4 w-4" />
                                Code
                            </a>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* Cover */}
            <div className="container-page [perspective:1600px]" ref={coverRef}>
                <motion.div
                    style={{ scale: coverScale, rotateX: coverRotate }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: EASE, delay: 0.45 }}
                    className={cn("rounded-[32px] bg-gradient-to-br p-3 sm:p-8 lg:p-12", project.tint)}
                >
                    <BrowserFrame url={project.host} badge={<VideoBadge />}>
                        <AutoplayVideo
                            src={project.video.src}
                            poster={project.video.poster}
                            label={`${project.name} product walkthrough, recorded from the live app`}
                            controls
                        />
                    </BrowserFrame>
                </motion.div>
            </div>

            {/* Screens */}
            <section aria-labelledby="screens-heading" className="container-page mt-16 md:mt-24">
                <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-4 py-10 text-paper sm:px-10 sm:py-14 lg:px-14 lg:py-16">
                    <div aria-hidden className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
                    <div aria-hidden className="absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-accent/25 blur-[120px]" />
                    <Reveal className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 id="screens-heading" className="eyebrow text-white/50">
                                Inside the product
                            </h2>
                            <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                                {shotCount} screens,{" "}
                                <span className="serif-accent text-accent-light">captured live.</span>
                            </p>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-white/55">
                            Swipe, use the arrow keys or pick a thumbnail. Click any screen to see it full size.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <ShotCarousel
                            shots={shots}
                            url={project.host}
                            label={`${project.name} screenshots`}
                            onOpen={openLightbox}
                            suspended={lightbox !== null}
                        />
                    </Reveal>
                </div>
            </section>

            {/* Body */}
            <div className="container-page grid grid-cols-1 gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
                <div className="space-y-24 lg:col-span-8">
                    <section>
                        <Reveal>
                            <h2 className="eyebrow mb-6">Overview</h2>
                            <p className="text-xl leading-relaxed text-neutral-700 md:text-2xl md:leading-relaxed">
                                {caseStudy.overview}
                            </p>
                        </Reveal>
                    </section>

                    <Reveal>
                        <Pipeline title={caseStudy.pipelineTitle} steps={caseStudy.pipeline} />
                    </Reveal>

                    <section>
                        <Reveal>
                            <h2 className="eyebrow mb-6">{caseStudy.challengesTitle}</h2>
                        </Reveal>
                        <div className="divide-y divide-line border-y border-line">
                            {caseStudy.challenges.map((item, i) => (
                                <Reveal key={item.title} className="grid gap-4 py-8 sm:grid-cols-[4rem_1fr]">
                                    <span className="font-display text-3xl font-semibold text-accent">
                                        0{i + 1}
                                    </span>
                                    <div>
                                        <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                                            {item.title}
                                        </h3>
                                        <p className="mt-3 leading-relaxed text-neutral-600">
                                            <InlineCode text={item.body} />
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </section>

                    <section>
                        <Reveal>
                            <h2 className="eyebrow mb-6">Key features</h2>
                        </Reveal>
                        <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.08}>
                            {caseStudy.features.map((feature) => (
                                <StaggerItem
                                    key={feature.title}
                                    className="card p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/30"
                                >
                                    <span className="mb-5 block h-1.5 w-8 rounded-full bg-accent" />
                                    <h3 className="font-display text-lg font-semibold tracking-tight">{feature.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                        <InlineCode text={feature.body} />
                                    </p>
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </section>
                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-4">
                    <Reveal className="card p-7 lg:sticky lg:top-28">
                        <h2 className="eyebrow mb-5">Architecture stack</h2>
                        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-line">
                            {caseStudy.architecture.map((tech) => (
                                <li
                                    key={tech}
                                    className="chip font-mono lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-3 lg:text-sm"
                                >
                                    <span className="mr-3 hidden h-1.5 w-1.5 rounded-full bg-accent lg:inline-block" />
                                    {tech}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 grid gap-2">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary group h-11 w-full"
                            >
                                Open live demo
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline h-11 w-full"
                            >
                                <Github className="h-4 w-4" />
                                View source
                            </a>
                        </div>
                    </Reveal>
                </aside>
            </div>

            {/* Next project */}
            <Link href={`/${nextProject.slug}`} className="group block border-t border-line">
                <div className="container-page flex items-center justify-between gap-8 py-20 md:py-28">
                    <div className="min-w-0">
                        <span className="eyebrow">Next project</span>
                        <span className="mt-4 block font-display text-5xl font-semibold tracking-[-0.04em] transition-colors duration-500 group-hover:text-accent sm:text-6xl md:text-8xl">
                            {nextProject.name}
                        </span>
                        <span className="mt-3 block font-serif text-xl italic text-neutral-600 sm:text-2xl">
                            {nextProject.tagline}
                        </span>
                    </div>
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-paper transition-all duration-500 ease-out-expo group-hover:-rotate-45 group-hover:bg-accent md:h-28 md:w-28">
                        <ArrowRight className="h-6 w-6 md:h-9 md:w-9" />
                    </span>
                </div>
            </Link>

            <AnimatePresence>
                {lightbox && (
                    <Lightbox
                        shots={shots}
                        index={lightbox.index}
                        direction={lightbox.dir}
                        onClose={closeLightbox}
                        onStep={stepLightbox}
                    />
                )}
            </AnimatePresence>
        </main>
    );
}
