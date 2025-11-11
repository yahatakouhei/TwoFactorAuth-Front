import styles from './page.module.css';

export default function DashboardPage() {
    return (
        <div className={styles.main}>
            <h1 className={styles.title}>ダッシュボード</h1>

            <div className={styles.content}>
                <p>ログイン成功</p>
            </div>
        </div>
    );
}