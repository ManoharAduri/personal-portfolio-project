import styles from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section className={styles.section}>
      <div>
        <h2 className={styles.heading}>About Me</h2>
        <p className={styles.copy}>
          I build intuitive front-end applications for startups and brands that want polished digital products. I enjoy working across the full stack, solving design challenges, and creating highly performant user experiences.
        </p>
      </div>

      <div className={styles.featureList}>
        <div>
          <h3 className={styles.featureTitle}>What I do</h3>
          <p className={styles.featureText}>
            I help turn ideas into functioning web products using Next.js, Tailwind CSS, React, and modern JavaScript. From landing pages to SaaS dashboards, I build clean interfaces that feel fast and easy to use.
          </p>
        </div>
        <div>
          <h3 className={styles.featureTitle}>How I work</h3>
          <p className={styles.featureText}>
            I focus on clarity, accessibility, and performance. I collaborate closely with product teams, designers, and stakeholders to deliver web experiences that look great on any device.
          </p>
        </div>
      </div>
    </section>
  );
}
