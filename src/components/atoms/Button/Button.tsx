"use client";
import React from "react";
import styles from "./Button.module.css";

type Props = React.ComponentProps<"button">;

export default function Button({ children, ...props }: Props) {
    return (
        <button
            {...props}
            className={`${styles.button} ${props.className || ''}`}
        >
            {children}
        </button>
    );
}