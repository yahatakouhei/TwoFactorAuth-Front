"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation';
import Input from "@/src/components/atoms/Input/Input";
import Button from "@/src/components/atoms/Button/Button";
import styles from "./TwoFactorAuthForm.module.css";

export default function TwoFactorAuthForm() {
    const [code, setCode] = useState("");
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // TODO: ここでサーバーに「認証コード」を送信するAPIを呼び出す
        console.log("認証コードが送信されました:", { code });

        // 認証成功後はダッシュボードに遷移
        router.push('/dashboard');
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>

            <p className={styles.description}>
                ご登録のEメールアドレスに送信された6桁の認証コードを入力してください。
            </p>

            {/* 認証コード入力欄 */}
            <div className={styles.fieldGroup}>
                <label htmlFor="code" className={styles.label}>
                    認証コード
                </label>
                <Input
                    id="code"
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                    maxLength={6} /* 6桁制限（仮） */
                    autoComplete="one-time-code" /* ブラウザによる自動入力を促す */
                />
            </div>

            <Button type="submit">
                認証
            </Button>
        </form>
    );
}