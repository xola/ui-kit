import { describe, expect, test, vi } from "vitest";

describe("numbers (SSR)", () => {
    // Node 21+ ships a global navigator, so stub it away to simulate SSR.
    test("imports and formats without a browser navigator", async () => {
        vi.stubGlobal("navigator", undefined);
        const { numberFormat, compactNumber } = await import("./numbers");
        expect(numberFormat(1234.5)).toBe("1,234.50");
        expect(typeof compactNumber(1_234_567)).toBe("string");
        vi.unstubAllGlobals();
    });
});

describe("roundNumber", () => {
    test("rounds currency values with the correct precision", async () => {
        const { roundNumber } = await import("./numbers");

        expect(roundNumber("USD", 1.005)).toBe(1.01);
        expect(roundNumber("USD", 1.235)).toBe(1.24);
        expect(roundNumber("USD", "1.234")).toBe(1.23);
        expect(roundNumber("JPY", 1.6)).toBe(2);
    });
});
