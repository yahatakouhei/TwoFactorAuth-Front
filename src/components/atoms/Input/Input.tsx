"use client";
import React from "react";
import styles from "./Input.module.css";

// Reactの<input>タグが持つ標準の属性 (type, value, onChangeなど) を
// すべて受け取れるように型定義
type Props = React.ComponentProps<"input">;

export default function Input(props: Props) {
    return (
        <input
            {...props} // 受け取った属性をすべて展開
            className={`${styles.input} ${props.className || ''}`}
        />
    );
}