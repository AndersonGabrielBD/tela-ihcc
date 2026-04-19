import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import Button from "../Button/Button.jsx";
import Divider from "../Divider/Divider.jsx";
import Input from "../Input/Input.jsx";
import SocialButtons from "../SocialButtons/SocialButtons.jsx";
import Typography from "../Typography/Typography.jsx";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
  }

  const forgotLink = (
    <a className={styles.link} href="#recuperar">
      Esqueceu a senha?
    </a>
  );

  const passwordToggle = (
    <button
      type="button"
      className={styles.iconBtn}
      onClick={() => setShowPassword((v) => !v)}
      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
    >
      {showPassword ? (
        <EyeOff size={20} strokeWidth={1.75} />
      ) : (
        <Eye size={20} strokeWidth={1.75} />
      )}
    </button>
  );

  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <Typography variant="h1" as="h2" className={styles.title}>
          Bem-vindo de volta
        </Typography>
        <Typography variant="caption" className={styles.subtitle}>
          Entre com sua conta para continuar
        </Typography>
      </header>

      <SocialButtons />

      <Divider />

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Input
          id="email"
          label="E-mail"
          type="email"
          name="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          leftIcon={<Mail />}
        />

        <Input
          id="password"
          label="Senha"
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          leftIcon={<Lock />}
          rightIcon={passwordToggle}
          labelEnd={forgotLink}
        />

        <Button
          type="submit"
          variant="primary"
          iconEnd={<ArrowRight size={18} strokeWidth={2.25} />}
        >
          Entrar
        </Button>
      </form>

      <Typography variant="caption" className={styles.footer}>
        Não tem uma conta?{" "}
        <a className={styles.linkStrong} href="#cadastro">
          Crie sua conta
        </a>
      </Typography>
    </div>
  );
}
