import Typography from "../Typography/Typography.jsx";
import styles from "./Divider.module.css";

export default function Divider({ label = "ou", className = "" }) {
  return (
    <div className={`${styles.row} ${className}`.trim()} role="separator">
      <span className={styles.line} />
      <Typography variant="caption" className={styles.label}>
        {label}
      </Typography>
      <span className={styles.line} />
    </div>
  );
}
