import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  disabled = false,
  onClick,
  iconEnd,
}) {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[variant]} ${className}`.trim()}
      disabled={disabled}
      onClick={onClick}
    >
      <span className={styles.content}>{children}</span>
      {iconEnd ? <span className={styles.iconEnd}>{iconEnd}</span> : null}
    </button>
  );
}
