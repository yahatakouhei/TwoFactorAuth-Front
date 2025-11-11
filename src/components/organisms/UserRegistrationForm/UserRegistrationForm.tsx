"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation';
import Input from "@/src/components/atoms/Input/Input";
import Button from "@/src/components/atoms/Button/Button";
import styles from "./UserRegistrationForm.module.css";

export default function UserRegistrationForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState(""); // 確認用パスワード
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // パスワードが一致するかチェック
        if (password !== confirmPassword) {
            alert("パスワードが一致しません。");
            return; // 送信を中止
        }

        // TODO: ここで「ユーザー登録」APIを呼び出す
        console.log("ユーザー登録:", { email, password });

        // 登録成功後、管理ダッシュボードに戻る（仮）
        alert("ユーザーを登録しました。");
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

            {/* 確認用パスワード */}
            <div className={styles.fieldGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>
                    パスワード（確認用）
                </label>
                <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
            </div>

            <Button type="submit">
                登録する
            </Button>
        </form>
    );
}