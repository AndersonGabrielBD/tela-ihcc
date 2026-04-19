import Typography from "../Typography/Typography.jsx";
import styles from "./Input.module.css";

/**
 * Campo de texto com rótulo, ícones e mensagem de erro opcional.
 * `labelEnd` exibe conteúdo à direita do rótulo (ex.: link "Esqueceu a senha?").
 */
export default function Input({
  id,
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  autoComplete,
  error,
  leftIcon,
  rightIcon,
  labelEnd,
  className = "",
}) {
  return (
    <div className={`${styles.wrap} ${className}`.trim()}>
      {labelEnd ? (
        <div className={styles.labelRow}>
          <Typography variant="label" as="label" htmlFor={id}>
            {label}
          </Typography>
          <span className={styles.labelEnd}>{labelEnd}</span>
        </div>
      ) : (
        <Typography variant="label" as="label" htmlFor={id}>
          {label}
        </Typography>
      )}
      <div
        className={`${styles.field} ${error ? styles.fieldError : ""}`.trim()}
      >
        {leftIcon ? <span className={styles.iconLeft}>{leftIcon}</span> : null}
        <input
          id={id}
          name={name ?? id}
          type={type}
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {rightIcon ? <span className={styles.iconRight}>{rightIcon}</span> : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
