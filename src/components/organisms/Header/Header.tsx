"use client";
import styles from './Header.module.css';
import { useRouter, usePathname } from 'next/navigation';

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const handleLogout = () => {
        // TODO: 本来はここでログアウトAPIを呼び出し、
        // サーバー側のセッションも破棄します。

        console.log("ログアウトしました。");

        // ログインページに強制的にリダイレクト
        router.push('/login');
    };

    return (
        <header className={styles.header}>
            <h1>
                Header
            </h1>
            {pathname === '/dashboard' && (
                <button
                    className={styles.logoutButton}
                    onClick={handleLogout}
                >
                    ログアウト
                </button>
            )}
        </header>
    );
}