import React from "react";
import { BaseInput } from "./BaseInput";

// A native select clips its text to the line box, so the line-height is taller than the font size.
// Padding shrinks by the same amount to keep each size as tall as the matching Input.
const sizeClasses = {
    small: "px-3 py-1 text-sm leading-4",
    medium: "px-3 py-2 text-base leading-4.5",
    large: "px-5 py-3 text-md leading-5",
};

export const Select = (props) => {
    return <BaseInput as="select" sizeClasses={sizeClasses} {...props} />;
};

Select.propTypes = BaseInput.propTypes;
