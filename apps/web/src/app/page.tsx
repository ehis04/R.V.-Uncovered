import Link from "next/link";

const focusAreas = [
  {
    title: "Match context",
    description:
      "See how score, player availability and possession shape performance.",
  },
  {
    title: "Clear methods",
    description:
      "Explore named metrics with their definitions, evidence and limitations.",
  },
  {
    title: "Grounded answers",
    description:
      "Ask questions of the data and see the measures behind each answer.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-6 sm:px-10 sm:py-10">
      <header className="flex items-center justify-between border-b border-border pb-5">
        <Link
          aria-label="R.V. Uncovered home"
          className="font-semibold tracking-tight"
          href="/"
        >
          R.V. Uncovered
        </Link>
        <p className="text-sm text-muted">Football, with context</p>
      </header>

      <main className="flex flex-1 flex-col justify-center py-16 sm:py-24">
        <section aria-labelledby="intro-title" className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
            A clearer view of performance
          </p>
          <h1
            className="text-4xl font-semibold tracking-tight sm:text-6xl"
            id="intro-title"
          >
            See the game in context.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Football numbers tell a better story when you understand the match
            situations behind them. R.V. Uncovered is building that view with
            transparent methods and measured evidence.
          </p>
          <p className="mt-8 inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted">
            Project foundations are in progress
          </p>
        </section>

        <section
          aria-labelledby="focus-title"
          className="mt-20 border-t border-border pt-8"
        >
          <h2 className="text-xl font-semibold" id="focus-title">
            What we are building
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {focusAreas.map((area) => (
              <article
                className="rounded-lg border border-border bg-surface p-6"
                key={area.title}
              >
                <h3 className="font-semibold">{area.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-border pt-5 text-sm text-muted">
        Built around public data and documented methods. No betting advice.
      </footer>
    </div>
  );
}
