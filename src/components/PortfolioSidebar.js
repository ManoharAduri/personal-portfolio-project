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
    <aside className="space-y-8 rounded-3xl bg-zinc-950/90 p-10 text-zinc-100 shadow-xl shadow-black/20">
      <div>
        <h2 className="text-2xl font-semibold">Featured Projects</h2>
        <div className="mt-6 space-y-4">
          {projects.map((project) => (
            <div key={project.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="font-semibold">{project.title}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{project.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold">Skills</h2>
        <ul className="mt-4 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill} className="rounded-2xl bg-white/5 px-4 py-3">{skill}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
