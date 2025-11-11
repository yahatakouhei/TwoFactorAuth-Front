"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation';

import Input from "@/src/components/atoms/Input/Input";
import Button from "@/src/components/atoms/Button/Button";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
    // フォームの入力値を保持するState
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    // フォーム送信時の処理
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // フォーム送信によるページリロードを防ぐ

        // TODO: ここでサーバーサイド（バックエンド）に
        // email と password を送信するAPIを呼び出します。
        console.log("フォームが送信されました:", { email, password });
        // ログイン成功後は、Eメール認証ページにリダイレクトさせます
        router.push('/verify');
    };

    return (
        // フォームとイベントハンドラを紐付け
        <form onSubmit={handleSubmit} className={styles.form}>

            {/* メールアドレス入力欄 */}
            <div className={styles.fieldGroup}>
                <label htmlFor="email" className={styles.label}>
                    メールアドレス
                </label>
                <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            {/* パスワード入力欄 */}
            <div className={styles.fieldGroup}>
                <label htmlFor="password" className={styles.label}>
                    パスワード
                </label>
                <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {/* 送信ボタン */}
            <Button type="submit">
                ログイン
            </Button>
        </form>
    );
}