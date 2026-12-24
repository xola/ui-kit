import getUserLocale from "get-user-locale";
import PropTypes from "prop-types";
import React from "react";
import { getSymbol, isZeroDecimal } from "../../helpers/currency";
import { almostZero, numberFormat, roundNumber } from "../../helpers/numbers";

const userLocale = getUserLocale();

// Drops an all-zero fraction (".00" in en-US, ",00" in de-DE) and nothing else, so a "." that
// groups thousands ("1.000,00 €") is left alone.
const removeZeroFraction = (formattedAmount, currency, locale) => {
    const decimal = new Intl.NumberFormat(locale, { style: "currency", currency })
        .formatToParts(1.5)
        .find((part) => part.type === "decimal");
    if (!decimal) {
        return formattedAmount;
    }

    const escaped = decimal.value.replace(/[$()*+.?[\\\]^{|}]/g, "\\$&");
    return formattedAmount.replace(new RegExp(`(\\d)${escaped}0+(?!\\d)`), "$1");
};

export const Currency = ({
    currency = "USD",
    locale = userLocale,
    shouldRemoveTrailingZeroes = true,
    maximumFractionDigits = 2,
    compact = false,
    isNarrowSymbolForm,
    children,
}) => {
    let amount = children;
    if (almostZero(amount)) {
        amount = 0;
    }

    const maxDigits = isZeroDecimal(currency) ? 0 : maximumFractionDigits;
    let formattedAmount = numberFormat(amount, currency, locale, maxDigits, compact);

    const isNegative = amount < 0;
    if (isNegative) {
        // Some locales (sv-SE, nb-NO, fi-FI...) format negatives with U+2212 instead of "-".
        formattedAmount = formattedAmount.replace(/[-\u2212]/, "");
    }

    if (compact) {
        return (
            <span className="ui-currency">
                {isNegative && "-"}
                {getSymbol(currency, locale, isNarrowSymbolForm)}
                {formattedAmount}
            </span>
        );
    }

    formattedAmount = shouldRemoveTrailingZeroes
        ? removeZeroFraction(formattedAmount, currency, locale)
        : formattedAmount;
    return (
        <span className="ui-currency">
            {isNegative && "-"}
            {formattedAmount}
        </span>
    );
};

Currency.propTypes = {
    currency: PropTypes.string,
    locale: PropTypes.string,
    shouldRemoveTrailingZeroes: PropTypes.bool,
    maximumFractionDigits: PropTypes.number,
    children: PropTypes.node.isRequired,
};

// TODO: See if this feature can be implemented as a prop on `Currency` component.
Currency.Round = ({ currency, children }) => {
    const number = roundNumber(currency, children);
    return <span className="ui-currency-round">{number}</span>;
};

Currency.Round.propTypes = {
    currency: PropTypes.string,
    children: PropTypes.node.isRequired,
};

Currency.Split = ({ currency = "USD", locale = userLocale, isNarrowSymbolForm, children }) => {
    let amount = children;
    if (almostZero(amount)) {
        amount = 0;
    }

    const roundedAmountArray = roundNumber(currency, amount).toString().split(".");
    const amountInt = roundedAmountArray[0];
    let amountDecimal = roundedAmountArray[1] || "0";

    // Appends '0' if the length of decimal value is 1 i.e 99.1 will become 99.10
    if (amountDecimal.length === 1) {
        amountDecimal += "0";
    }

    const formattedAmountInt = numberFormat(amountInt, currency, locale, 0, isNarrowSymbolForm);

    return (
        <span title={amount} className="ui-currency-split">
            <span className="ui-currency-split-int">{formattedAmountInt}</span>
            {!isZeroDecimal(currency) && (
                <span className="ui-currency-split-decimal pl-1">
                    <sup>{amountDecimal}</sup>
                </span>
            )}
        </span>
    );
};

Currency.Split.propTypes = {
    currency: PropTypes.string,
    locale: PropTypes.string,
    children: PropTypes.node.isRequired,
    isNarrowSymbolForm: PropTypes.bool,
};
