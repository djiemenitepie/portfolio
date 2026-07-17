const projects = [
  {
    name: "TomatoGuard",
    file: "predict.py",
    snippet: 'model.predict("leaf.jpg")\n> "early_blight" (94%)',
    description:
      "A tomato-leaf disease detector — trained an image classification model on leaf photos, then shipped a web interface so anyone can upload a photo and get a diagnosis.",
    tags: ["Machine Learning", "HTML", "Vercel"],
    href: "https://github.com/djiemenitepie/tomatoguard-site",
  },
  {
    name: "Task Manager",
    file: "task_list.dart",
    snippet: 'Platform.target\n> android · ios · web · desktop',
    description:
      "A cross-platform task manager built with Flutter — one codebase shipping to Android, iOS, web, and desktop.",
    tags: ["Flutter", "Dart"],
    href: "https://github.com/djiemenitepie/MAD400-LMUI250757-TaskManager",
  },
  {
    name: "Recipe API",
    file: "routes/recipes.js",
    snippet: "GET /recipes?tag=vegan\n> 200 OK · 24 results",
    description:
      "A backend for recipe management — full CRUD, advanced filtering, and a MongoDB data layer built with Node.js and Express.",
    tags: ["Node.js", "Express", "MongoDB"],
    href: "https://github.com/djiemenitepie/JS_CA",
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
          <a
            key={project.name}
            href={project.href}
            target={project.href.startsWith("http") ? "_blank" : undefined}
            rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group flex flex-col justify-between gap-6 overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent"
          >
            <div>
              <div className="overflow-hidden border-b border-border">
                <div className="flex items-center gap-1.5 border-b border-border bg-canvas px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-border" />
                  <span className="h-2 w-2 rounded-full bg-border" />
                  <span className="h-2 w-2 rounded-full bg-border" />
                  <span className="ml-2 font-mono text-[11px] text-muted">{project.file}</span>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-mono text-[12px] leading-6 text-muted">
                  <code>
                    {project.snippet.split("\n").map((line, index) =>
                      index === 0 ? (
                        <span key={index} className="text-ink">
                          {line}
                          {"\n"}
                        </span>
                      ) : (
                        <span key={index} className="text-accent">
                          {line}
                        </span>
                      )
                    )}
                  </code>
                </pre>
              </div>

              <div className="space-y-3 p-6 pb-0">
                <h3 className="text-lg font-semibold text-ink">{project.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{project.description}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 p-6 pt-0">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border px-2 py-1 font-mono text-[11px] uppercase tracking-wide text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
