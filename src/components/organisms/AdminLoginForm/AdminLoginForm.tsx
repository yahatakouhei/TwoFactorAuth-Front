"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation'; 

// Atomsをインポート
import Input from "@/src/components/atoms/Input/Input";
import Button from "@/src/components/atoms/Button/Button";
import styles from "./AdminLoginForm.module.css";

export default function AdminLoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // TODO: ここで「管理画面用」のログインAPIを呼び出す
        console.log("管理画面ログイン:", { email, password });

        // 認証成功後、管理画面ダッシュボードにリダイレクト
        router.push('/admin/dashboard');
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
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

            <Button type="submit">
                ログイン
            </Button>
        </form>
    );
}