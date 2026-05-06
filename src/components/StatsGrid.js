import styles from "./StatsGrid.module.css";

export default function StatsGrid() {
  const stats = [
    { label: "Location", value: "Mumbai, India" },
    { label: "Focus", value: "Next.js & UX" },
    { label: "Experience", value: "5+ years" },
    { label: "Email", value: "hello@example.com" },
  ];

  return (
    <div className={styles.grid}>
      {stats.map((item) => (
        <div key={item.label} className={styles.card}>
          <p className={styles.cardTitle}>{item.label}</p>
          <p className={styles.cardText}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
