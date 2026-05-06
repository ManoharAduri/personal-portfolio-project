import styles from "./PortfolioSidebar.module.css";

export default function PortfolioSidebar() {
  const projects = [
    {
      title: "Design System Launch",
      description: "Built a responsive component library and documentation site for a fast-growing product team.",
    },
    {
      title: "E-commerce Rebuild",
      description: "Delivered a high-performance storefront with improved conversions and accessibility.",
    },
  ];

  const skills = [
    "Next.js",
    "Tailwind CSS",
    "React",
    "JavaScript",
    "UI/UX",
    "Performance",
  ];

  return (
    <aside className={styles.sidebar}>
      <div>
        <h2 className={styles.heading}>Featured Projects</h2>
        <div className={styles.projects}>
          {projects.map((project) => (
            <div key={project.title} className={styles.projectCard}>
              <p className={styles.projectTitle}>{project.title}</p>
              <p className={styles.projectText}>{project.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className={styles.heading}>Skills</h2>
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill} className={styles.skillItem}>{skill}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
