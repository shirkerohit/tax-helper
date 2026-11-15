/**
 * Single place that knows every localStorage key this site uses.
 * "Start over / Restart" must wipe ALL of them - a partial reset leaves
 * stale answers behind (e.g. the Understand journey still showing context
 * chips from a previous run).
 */

const KEY_PREFIX = "tax-helper:";

// One-off keys that don't share the prefix.
const EXTRA_KEYS = ["tax-period"];

export function clearAllTaxHelperStorage(): void {
    try {
        const doomed: string[] = [];
        for (let i = 0; i < window.localStorage.length; i++) {
            const key = window.localStorage.key(i);
            if (
                key &&
                (key.startsWith(KEY_PREFIX) || EXTRA_KEYS.includes(key))
            ) {
                doomed.push(key);
            }
        }
        for (const key of doomed) window.localStorage.removeItem(key);
    } catch {
        /* storage unavailable - nothing to clear */
    }
}
