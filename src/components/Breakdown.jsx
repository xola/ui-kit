import { isNumber } from "es-toolkit/compat";
import PropTypes from "prop-types";
import React, { createContext, useContext, useMemo } from "react";
import cn from "../helpers/classnames";
import { Currency } from "./Utilities/Currency";

const colors = {
    default: "text-gray-darker",
    black: "text-black",
    primary: "text-primary",
    secondary: "text-secondary",
    warning: "text-warning",
    success: "text-success",
    danger: "text-danger",
    caution: "text-caution",
};

const CurrencyContext = createContext();

export const Breakdown = ({ children, className, currency, locale, ...rest }) => {
    const value = useMemo(() => ({ currency, locale }), [currency, locale]);
    return (
        <CurrencyContext.Provider value={value}>
            <table className={cn("ui-breakdown", "w-full", className)} {...rest}>
                <tbody>{children}</tbody>
            </table>
        </CurrencyContext.Provider>
    );
};

Breakdown.propTypes = {
    children: PropTypes.node,
    className: PropTypes.string,
    currency: PropTypes.string.isRequired,
    locale: PropTypes.string,
};

const BreakdownItem = ({
    info,
    methodIcon,
    secondary,
    value,
    color = "default",
    className,
    classNames = { key: "", children: "", info: "", value: "" },
    children,
    ...rest
}) => {
    // When BreakdownItem is directly used without outer <Breakdown /> component, the context would be `undefined`
    const { currency, locale } = useContext(CurrencyContext) ?? {};

    return (
        <tr className={cn("ui-breakdown-item", colors[color], className)} {...rest}>
            <td colSpan={2} className={cn("break-words text-left leading-none", classNames.key)}>
                <span className="mr-0.5">{methodIcon}</span>
                <span className={cn("mr-1 break-normal md:break-all", classNames.children)}>{children ?? ""}</span>
                <span className={cn("text-sm", classNames.info)}>
                    {info && (
                        <span className="mr-2 rounded bg-white p-1 uppercase text-black empty:hidden">{info}</span>
                    )}
                    {secondary && <span className="empty:hidden">{secondary}</span>}
                </span>
            </td>

            <td className={cn("w-[1%] whitespace-nowrap pl-4 text-right", classNames.value)}>
                {isNumber(value) ? (
                    <Currency shouldRemoveTrailingZeroes={false} currency={currency} locale={locale}>
                        {value}
                    </Currency>
                ) : (
                    <span>{value}</span>
                )}
            </td>
        </tr>
    );
};

BreakdownItem.propTypes = {
    children: PropTypes.node,
    info: PropTypes.node,
    methodIcon: PropTypes.node,
    secondary: PropTypes.node,
    value: PropTypes.node,
    className: PropTypes.string,
    classNames: PropTypes.object,
    color: PropTypes.oneOf(Object.keys(colors)),
};

Breakdown.Item = BreakdownItem;
Breakdown.Item.displayName = "Breakdown.Item";

const BreakdownSubtotalItem = ({
    info,
    value,
    color = "black",
    className,
    classNames = { children: "", info: "", value: "" },
    children,
    ...rest
}) => {
    const { currency, locale } = useContext(CurrencyContext) ?? {};

    return (
        <tr className={cn("ui-breakdown-subtotal-item", "font-bold", colors[color], className)} {...rest}>
            <td className={cn("pt-1 pb-4 text-left", classNames.children)}>{children}</td>
            <td className={cn("whitespace-nowrap pt-1 pb-4 text-right", classNames.info)}>{info}</td>

            <td className={cn("w-[1%] whitespace-nowrap pt-1 pb-4 pl-4 text-right", classNames.value)}>
                <Currency shouldRemoveTrailingZeroes={false} currency={currency} locale={locale}>
                    {value}
                </Currency>
            </td>
        </tr>
    );
};

BreakdownSubtotalItem.propTypes = {
    children: PropTypes.node,
    info: PropTypes.node,
    value: PropTypes.node,
    className: PropTypes.string,
    classNames: PropTypes.object,
    color: PropTypes.oneOf(Object.keys(colors)),
};

Breakdown.SubtotalItem = BreakdownSubtotalItem;
Breakdown.SubtotalItem.displayName = "Breakdown.SubtotalItem";

const BreakdownSeparator = ({ className, ...rest }) => {
    return (
        <tr className={cn("ui-breakdown-separator", className)} {...rest}>
            <td colSpan={3} className="border-b border-gray-light pb-1" />
        </tr>
    );
};

BreakdownSeparator.propTypes = {
    className: PropTypes.string,
};

Breakdown.Separator = BreakdownSeparator;
Breakdown.Separator.displayName = "Breakdown.Separator";
