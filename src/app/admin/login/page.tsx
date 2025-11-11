import styles from './page.module.css';
import AdminLoginForm from '@/src/components/organisms/AdminLoginForm/AdminLoginForm';

export default function AdminLoginPage() {
    return (
        <div className={styles.main}>
            <div className={styles.card}>
                <h1 className={styles.title}>
                    管理画面 ログイン
                </h1>
                <AdminLoginForm />
            </div>
        </div>
    );
}