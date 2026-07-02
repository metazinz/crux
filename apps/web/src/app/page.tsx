import { Discipline, Goal } from "@crux/shared";

const DISCIPLINE_LABELS: Record<Discipline, string> = {
  bouldering: "Bouldering",
  top_rope: "Top rope",
  lead: "Lead",
  trad: "Trad",
};

const GOAL_LABELS: Record<Goal, string> = {
  project: "Project",
  train: "Train",
  learn: "Learn",
  teach: "Teach",
  social: "Social",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            Crux
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Find the right climbing partner.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Buddies to push your grade, learn from, or just share the wall with —
            so every session grows you and your crew. This is the web surface;
            the app is where the loops live.
          </p>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-zinc-500">Disciplines</h2>
          <div className="flex flex-wrap gap-2">
            {Discipline.options.map((d) => (
              <span
                key={d}
                className="rounded-full border border-black/[.08] px-3 py-1 text-sm text-zinc-800 dark:border-white/[.145] dark:text-zinc-200"
              >
                {DISCIPLINE_LABELS[d]}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-zinc-500">Session goals</h2>
          <div className="flex flex-wrap gap-2">
            {Goal.options.map((g) => (
              <span
                key={g}
                className="rounded-full bg-emerald-600/10 px-3 py-1 text-sm text-emerald-700 dark:text-emerald-400"
              >
                {GOAL_LABELS[g]}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
