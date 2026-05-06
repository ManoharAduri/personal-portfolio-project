export default function ContactCta() {
  return (
    <section className="rounded-3xl bg-white/90 p-10 shadow-xl shadow-zinc-200/70 dark:bg-zinc-900/90 dark:shadow-black/20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">Let’s build something great.</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-300">
            If you have a web project, product idea, or need help leveling up your digital presence, let’s connect.
          </p>
        </div>
        <a
          href="mailto:hello@example.com"
          className="inline-flex h-14 items-center justify-center rounded-full bg-zinc-950 px-8 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
