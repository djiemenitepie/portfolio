const projects = [
  {
    name: "Ledger",
    description:
      "A small-business invoicing dashboard. Built the data model and auth from scratch, then used Claude to iterate quickly on the UI once the backend was solid.",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
  },
  {
    name: "Fieldnotes",
    description:
      "A note-taking app used as a deliberate test of agentic coding: how far an AI agent could get unsupervised on a real feature, and where a human had to step in.",
    tags: ["React", "Node.js", "SQLite"],
  },
  {
    name: "Palette",
    description:
      "A contrast-checking tool for design systems, prompted into existence in an afternoon, then hardened by hand for the edge cases the first draft missed.",
    tags: ["TypeScript", "Vite"],
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="mx-auto max-w-5xl border-t border-border px-5 py-20 md:px-6 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Featured work
          </h2>
          <p className="mt-2 max-w-md text-muted">
            Selected projects, including where AI-assisted coding shaped the process.
          </p>
        </div>
        <span className="font-mono text-xs text-muted">/projects</span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-ink">{project.name}</h3>
              <p className="text-sm leading-relaxed text-muted">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border px-2 py-1 font-mono text-[11px] uppercase tracking-wide text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
