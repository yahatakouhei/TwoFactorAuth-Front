import styles  from "./page.module.css";
import LoginForm from "@/src/components/organisms/LoginForm/LoginForm";

export default function LoginPage() {
    return (
        <div className={styles.main}>
            <div className={styles.card}>
                <h1 className={styles.title}>
                ログイン
                </h1>
            <LoginForm />
            </div>
        </div>
    );
}