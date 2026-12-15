import { cn } from "@/lib/utils";

/** Renders text, turning `backtick` segments into styled inline code. */
export function InlineCode({ text, tone = "light" }: { text: string; tone?: "light" | "dark" }) {
    const parts = text.split(/(`[^`]+`)/g);
    return (
        <>
            {parts.map((part, i) =>
                part.startsWith("`") && part.endsWith("`") ? (
                    <code
                        key={i}
                        className={cn(
                            "rounded-md px-1.5 py-0.5 font-mono text-[0.85em]",
                            tone === "dark" ? "bg-white/10 text-white" : "bg-accent-soft text-accent-hover"
                        )}
                    >
                        {part.slice(1, -1)}
                    </code>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </>
    );
}
