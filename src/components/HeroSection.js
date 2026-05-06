import StatsGrid from "@/components/StatsGrid";

export default function HeroSection() {
  return (
    <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-10 shadow-xl shadow-zinc-200/70 backdrop-blur dark:bg-zinc-900/80 dark:shadow-black/20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
            Personal portfolio
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            Crafting modern web experiences with clean design and thoughtful code.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-300 sm:text-lg">
            I'm a frontend developer focused on building fast, accessible, and visually engaging websites using Next.js, Tailwind CSS, and the latest JavaScript practices.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/20">
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">Currently</p>
          <p className="mt-3 text-2xl font-semibold text-zinc-950 dark:text-zinc-100">Open to new projects</p>
          <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            Available for freelance work, contract roles, or collaborations on product-driven web apps.
          </p>
        </div>
      </div>

      <StatsGrid />
    </header>
  );
}
