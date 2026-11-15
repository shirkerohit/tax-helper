"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Every navigation should start at the top of the page.
 *
 * - Path change: land at the top.
 * - Search-param change: this is how step-based journeys move
 *   (`?step=2`), so start the new step at the top too.
 * - Hash-only change (same path, no ?begin=): honour the anchor for in-page navigation.
 *
 * The `?begin=` param signals the guided flow is starting - always scroll to top
 * even if there's a hash (the hash is for history, not scroll target).
 *
 * Uses an instant jump rather than the global smooth-scroll behaviour:
 * a new page should already be at the top, not animate its way there.
 */
export default function ScrollToTop() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const prevPathRef = useRef(pathname);

    useEffect(() => {
        const isSamePath = prevPathRef.current === pathname;
        prevPathRef.current = pathname;

        // Check if guided flow is starting (has ?begin= param)
        const isGuidedStart = searchParams.has("begin");

        // Only honour hash for in-page navigation (same path, no ?begin=, hash changed)
        // For any path change, search-param change, or guided start, always go to top.
        const hash = window.location.hash;
        if (isSamePath && !isGuidedStart && hash) {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView({ block: "start" });
                return;
            }
        }

        const root = document.documentElement;
        const previous = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        root.style.scrollBehavior = previous;
    }, [pathname, searchParams]);

    return null;
}
