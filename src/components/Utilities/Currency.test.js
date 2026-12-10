import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Currency } from "./Currency";

const NBSP = "\u00A0";

const shown = (amount, props) =>
    renderToStaticMarkup(React.createElement(Currency, props, amount))
        .replace(/<[^>]+>/g, "")
        .replace(/&#x27;/g, "'");

describe("Currency", () => {
    it("shows en-US amounts as before", () => {
        expect(shown(1000, { currency: "USD", locale: "en-US" })).toBe("$1,000");
        expect(shown(12.5, { currency: "USD", locale: "en-US" })).toBe("$12.50");
        expect(shown(-3, { currency: "USD", locale: "en-US" })).toBe("-$3");
        expect(shown(2000, { currency: "CHF", locale: "de-CH" })).toBe(`CHF${NBSP}2'000`);
    });

    it("keeps the thousands of locales that group with a dot", () => {
        expect(shown(1000, { currency: "EUR", locale: "de-DE" })).toBe(`1.000${NBSP}€`);
        expect(shown(10_000, { currency: "EUR", locale: "es-ES" })).toBe(`10.000${NBSP}€`);
        expect(shown(2005.5, { currency: "BRL", locale: "pt-BR" })).toBe(`R$${NBSP}2.005,50`);
    });

    it("shows one minus sign in locales that format negatives with U+2212", () => {
        expect(shown(-12.5, { currency: "SEK", locale: "sv-SE" })).toBe(`-12,50${NBSP}kr`);
    });

    it("only drops a zero fraction when maximumFractionDigits is 3", () => {
        expect(shown(12, { currency: "USD", locale: "en-US", maximumFractionDigits: 3 })).toBe("$12");
    });
});
