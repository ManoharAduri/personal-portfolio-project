import StatsGrid from "@/components/StatsGrid";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <header className={styles.heroSection}>
      <div className={styles.heroRow}>
        <div className={styles.heroCopy}>
          <p className={styles.heroLabel}>Personal portfolio</p>
          <h1 className={styles.heroTitle}>
            Crafting modern web experiences with clean design and thoughtful code.
          </h1>
          <p className={styles.heroText}>
            I'm a frontend developer focused on building fast, accessible, and visually engaging websites using Next.js, Tailwind CSS, and the latest JavaScript practices.
          </p>
        </div>

        <div className={styles.heroCard}>
          <p className={styles.heroCardLabel}>Currently</p>
          <p className={styles.heroCardTitle}>Open to new projects</p>
          <p className={styles.heroCardText}>
            Available for freelance work, contract roles, or collaborations on product-driven web apps.
          </p>
        </div>
      </div>

      <StatsGrid />
    </header>
  );
}
