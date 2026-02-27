/**
 * Syncs the admin panel content to the Next.js frontend API.
 * The frontend runs on port 3000 and exposes /api/content.
 * Changes saved here instantly affect what Gallery.tsx and Results.tsx display.
 */

const FRONTEND_API = "http://localhost:3000/api/content";

/** Push current content to the Next.js frontend. Silently fails if frontend is offline. */
export async function syncToFrontend(content: object): Promise<void> {
    try {
        await fetch(FRONTEND_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(content)
        });
    } catch {
        // Frontend dev server not running — no-op, content stays in localStorage
    }
}

/** Pull content from the frontend (used on admin panel startup to stay in sync). */
export async function pullFromFrontend(): Promise<object | null> {
    try {
        const res = await fetch(FRONTEND_API);
        if (!res.ok) return null;
        return await res.json();
    } catch {
        return null;
    }
}
