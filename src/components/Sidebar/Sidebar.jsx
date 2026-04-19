import { CalendarDays } from "lucide-react";
import Typography from "../Typography/Typography.jsx";
import styles from "./Sidebar.module.css";

const stats = [
  { value: "2k+", label: "Profissionais" },
  { value: "50k+", label: "Agendamentos" },
  { value: "4.9", label: "Avaliação" },
];

export default function Sidebar({
  brandName = "Agendly",
  className = "",
}) {
  return (
    <aside className={`${styles.sidebar} ${className}`.trim()}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.glowSecondary} aria-hidden />

      <header className={styles.header}>
        <span className={styles.logoMark} aria-hidden>
          <CalendarDays size={28} strokeWidth={1.75} />
        </span>
        <Typography variant="h3" as="span" className={styles.brand}>
          {brandName}
        </Typography>
      </header>

      <div className={styles.hero}>
        <Typography variant="h1" as="h1" className={styles.heroTitle}>
          Organize seus atendimentos com praticidade.
        </Typography>
        <Typography variant="body" as="p" className={styles.heroSubtitle}>
          Gerencie seus agendamentos em um só lugar.
        </Typography>
      </div>

      <footer className={styles.stats}>
        {stats.map((item) => (
          <div key={item.label} className={styles.stat}>
            <Typography variant="h2" as="p" className={styles.statValue}>
              {item.value}
            </Typography>
            <Typography variant="caption" as="p" className={styles.statLabel}>
              {item.label}
            </Typography>
          </div>
        ))}
      </footer>
    </aside>
  );
}
