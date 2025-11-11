import styles from './page.module.css';
import UserRegistrationForm from '@/src/components/organisms/UserRegistrationForm/UserRegistrationForm';

export default function RegisterPage() {
    return (
        <div className={styles.main}>
            <div className={styles.card}>
                <h1 className={styles.title}>
                    新規ユーザー登録
                </h1>

                <UserRegistrationForm />

            </div>
        </div>
    );
}