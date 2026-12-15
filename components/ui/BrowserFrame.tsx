import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
    url: string;
    src?: string;
    alt?: string;
    sizes?: string;
    preload?: boolean;
    className?: string;
    imageClassName?: string;
    /** Replaces the screenshot, e.g. with a video. Rendered inside the 16:10 viewport. */
    children?: ReactNode;
    /** Small element shown on the right of the address bar. */
    badge?: ReactNode;
};

/** A screenshot (or video) dressed in minimal browser chrome. All screenshots are 16:10. */
export function BrowserFrame({
    url,
    src,
    alt = "",
    sizes,
    preload,
    className,
    imageClassName,
    children,
    badge,
}: BrowserFrameProps) {
    return (
        <div
            className={cn(
                "overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_30px_80px_-30px_rgba(14,14,16,0.35)]",
                className
            )}
        >
            <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f3f2ee] px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <div className="ml-3 hidden min-w-0 flex-1 truncate rounded-md border border-black/5 bg-white px-3 py-0.5 text-center font-mono text-[10.5px] text-neutral-500 sm:block">
                    {url}
                </div>
                {badge && <div className="ml-auto shrink-0 sm:ml-2">{badge}</div>}
            </div>
            <div className="relative aspect-[16/10] bg-ink">
                {children ??
                    (src && (
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            sizes={sizes}
                            preload={preload}
                            className={cn("object-cover object-top", imageClassName)}
                        />
                    ))}
            </div>
        </div>
    );
}
