export default function AboutSection() {
  return (
    <section className="space-y-8 rounded-3xl bg-white/90 p-10 shadow-xl shadow-zinc-200/70 dark:bg-zinc-900/90 dark:shadow-black/20">
      <div>
        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">About Me</h2>
        <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">
          I build intuitive front-end applications for startups and brands that want polished digital products. I enjoy working across the full stack, solving design challenges, and creating highly performant user experiences.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">What I do</h3>
          <p className="mt-3 text-base leading-8 text-zinc-600 dark:text-zinc-300">
            I help turn ideas into functioning web products using Next.js, Tailwind CSS, React, and modern JavaScript. From landing pages to SaaS dashboards, I build clean interfaces that feel fast and easy to use.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">How I work</h3>
          <p className="mt-3 text-base leading-8 text-zinc-600 dark:text-zinc-300">
            I focus on clarity, accessibility, and performance. I collaborate closely with product teams, designers, and stakeholders to deliver web experiences that look great on any device.
          </p>
        </div>
      </div>
    </section>
  );
}
