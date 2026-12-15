"use client";

import { cn } from "@/lib/utils";

/**
 * Card with a soft accent glow that follows the cursor.
 * Writes CSS variables directly, so mouse movement never re-renders React.
 */
export function SpotlightCard({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    return (
        <div onPointerMove={handleMove} className={cn("spotlight group relative overflow-hidden", className)}>
            <div className="relative h-full">{children}</div>
        </div>
    );
}
