import React from "react";
import { createIcon } from "./helpers/icon";

export const ReplyIcon = createIcon((props) => {
    return (
        <svg viewBox="0 0 14 14" width={14} height={14} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M5.25 8.167L2.333 5.25 5.25 2.333M2.333 5.25h6.125a3.208 3.208 0 010 6.417H6.417"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
});

ReplyIcon.tags = ["respond", "answer", "message", "email", "inbox", "back"];
