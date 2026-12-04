import { describe, expect, test } from "vitest";
import { BaseChartOptions } from "./BaseChartOptions";
import { HistogramOptions } from "./HistogramOptions";
import { PieOptions } from "./PieOptions";

describe("chart options", () => {
    test("merge preset overrides without mutating shared defaults", () => {
        expect(HistogramOptions.chart.type).toBe("line");
        expect(HistogramOptions.chart.spacingLeft).toBe(0);
        expect(PieOptions.chart.type).toBe("pie");
        expect(PieOptions.tooltip.enabled).toBe(true);
        expect(BaseChartOptions.chart.type).toBeUndefined();
    });
});
