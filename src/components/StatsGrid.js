export default function StatsGrid() {
  const stats = [
    { label: "Location", value: "Mumbai, India" },
    { label: "Focus", value: "Next.js & UX" },
    { label: "Experience", value: "5+ years" },
    { label: "Email", value: "hello@example.com" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div key={item.label} className="rounded-3xl bg-zinc-100 p-5 text-sm text-zinc-700 shadow-sm shadow-zinc-200/50 dark:bg-zinc-800 dark:text-zinc-200 dark:shadow-black/10">
          <p className="font-semibold text-zinc-950 dark:text-zinc-100">{item.label}</p>
          <p className="mt-2">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
