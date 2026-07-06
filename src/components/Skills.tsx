const groups = [
  { label: "Languages", items: ["HTML", "CSS", "JavaScript", "Python", "SQL"] },
  { label: "Frameworks", items: ["React", "Next.js"] },
  { label: "AI-Assisted Development", items: ["Prompt-driven builds", "Agentic coding workflows"] },
];

export default function Skills() {
  return (
    <section className="mx-auto max-w-5xl border-t border-border px-5 py-20 md:px-6 md:py-28">
      <h2 className="mb-12 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        Tools &amp; technologies
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label} className="rounded-lg border border-border bg-surface p-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
              {group.label}
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
