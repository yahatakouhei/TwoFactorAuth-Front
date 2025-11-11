import styles from './page.module.css';
import Link from 'next/link';

export default function AdminDashboardPage() {
    return (
        <div className={styles.main}>
            <h1 className={styles.title}>管理ダッシュボード</h1>

            <div className={styles.content}>
                <p>管理画面へようこそ。</p>

                <Link href="/admin/register">
                    新しいユーザーを登録する
                </Link>
            </div>
        </div>
    );
}