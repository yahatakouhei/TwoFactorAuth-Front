import styles from './page.module.css';
import TwoFactorAuthForm from '@/src/components/organisms/TwoFactorAuthForm/TwoFactorAuthForm';

export default function VerifyPage() {
    return (
        <div className={styles.main}>
            <div className={styles.card}>

                <h1 className={styles.title}>
                    二段階認証
                </h1>

                <TwoFactorAuthForm />

            </div>
        </div>
    );
}