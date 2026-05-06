import styles from "./ContactCta.module.css";

export default function ContactCta() {
  return (
    <section className={styles.contactCard}>
      <div className={styles.row}>
        <div>
          <h2 className={styles.heading}>Let’s build something great.</h2>
          <p className={styles.text}>
            If you have a web project, product idea, or need help leveling up your digital presence, let’s connect.
          </p>
        </div>
        <a href="mailto:hello@example.com" className={styles.button}>
          Contact me
        </a>
      </div>
    </section>
  );
}
