import LoginForm from "../components/LoginForm/LoginForm.jsx";
import Sidebar from "../components/Sidebar/Sidebar.jsx";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <Sidebar className={styles.sidebar} />
      <main className={styles.main}>
        <LoginForm />
      </main>
    </div>
  );
}
