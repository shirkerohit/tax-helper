import type { ReactNode } from "react";

export interface StickyNoteProps {
    /** Short heading, e.g. "Don't forget!" */
    title?: string;
    children: ReactNode;
    /** Paper tint. Defaults to classic amber sticky. */
    tone?: "amber" | "rose" | "emerald" | "blue";
    className?: string;
}

const toneClasses: Record<NonNullable<StickyNoteProps["tone"]>, string> = {
    amber: "bg-amber-100 text-amber-950",
    rose: "bg-rose-100 text-rose-950",
    emerald: "bg-emerald-100 text-emerald-950",
    blue: "bg-sky-100 text-sky-950",
};

const pinClasses: Record<NonNullable<StickyNoteProps["tone"]>, string> = {
    amber: "bg-amber-300 text-amber-900",
    rose: "bg-rose-300 text-rose-900",
    emerald: "bg-emerald-300 text-emerald-900",
    blue: "bg-sky-300 text-sky-900",
};

/**
 * A desk-note callout for the gotchas people actually miss
 * ("regime resets every year!", "AIS ≠ Form 16").
 * Flat, square, horizontal - sits inline with the content, no tilt.
 * Pure presentation - factual copy comes from validated data.
 */
export default function StickyNote({
    title,
    children,
    tone = "amber",
    className = "",
}: StickyNoteProps) {
    return (
        <aside
            className={`mt-6 flex items-start gap-3 rounded-lg px-4 py-3.5 shadow-sm ${toneClasses[tone]} ${className}`}
            aria-label={title ?? "Note"}
        >
            <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-black ${pinClasses[tone]}`}
            >
                !
            </span>
            <div className="min-w-0">
                {title && (
                    <p className="text-xs font-extrabold uppercase tracking-widest opacity-70">
                        {title}
                    </p>
                )}
                <div className="mt-0.5 text-sm font-medium leading-relaxed">
                    {children}
                </div>
            </div>
        </aside>
    );
}
