import { describe, expect, test, vi } from "vitest";

describe("date (SSR)", () => {
    // Node 21+ ships a global navigator, so stub it away to simulate SSR.
    test("imports without a browser navigator", async () => {
        vi.stubGlobal("navigator", undefined);
        const { formatDate } = await import("./date");

        expect(formatDate(new Date(2026, 11, 6))).toBe("2026-12-06");
        vi.unstubAllGlobals();
    });
});
