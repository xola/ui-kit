import React from "react";
import { createIcon } from "./helpers/icon";

export const PaperclipIcon = createIcon((props) => {
    return (
        <svg viewBox="0 0 14 14" width={14} height={14} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M12.507 6.446l-5.361 5.361a3.5 3.5 0 01-4.953-4.953l5.361-5.361a2.333 2.333 0 013.302 3.302l-5.367 5.361a1.167 1.167 0 01-1.651-1.651l4.953-4.947"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
});

PaperclipIcon.tags = ["attachment", "attach", "file", "clip"];
