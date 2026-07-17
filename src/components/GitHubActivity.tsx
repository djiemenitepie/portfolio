const GITHUB_USER = "djiemenitepie";

type Repo = {
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

function timeAgo(iso: string) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  const units: [string, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [label, secondsInUnit] of units) {
    const count = Math.floor(seconds / secondsInUnit);
    if (count >= 1) return `${count} ${label}${count > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

async function getGitHubStats() {
  const headers = { Accept: "application/vnd.github+json" };
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, {
      headers,
      next: { revalidate: 3600 },
    }),
  ]);

  if (!userRes.ok || !reposRes.ok) return null;

  const user: { public_repos: number } = await userRes.json();
  const repos: Repo[] = await reposRes.json();

  const languageCounts = new Map<string, number>();
  let lastPush = 0;

  for (const repo of repos) {
    if (repo.language) {
      languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
    }
    const pushed = new Date(repo.pushed_at).getTime();
    if (pushed > lastPush) lastPush = pushed;
  }

  const topLanguages = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([language]) => language);

  return {
    publicRepos: user.public_repos,
    topLanguages,
    lastActive: lastPush ? timeAgo(new Date(lastPush).toISOString()) : null,
  };
}

export default async function GitHubActivity() {
  const stats = await getGitHubStats();
  if (!stats) return null;

  const items = [
    { label: "Public repos", value: String(stats.publicRepos) },
    { label: "Most used", value: stats.topLanguages.join(" · ") || "—" },
    { label: "Last commit", value: stats.lastActive ?? "—" },
  ];

  return (
    <section className="mx-auto max-w-5xl border-t border-border px-5 py-20 md:px-6 md:py-28">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Currently shipping
          </h2>
          <p className="mt-2 max-w-md text-muted">
            Live from GitHub — no filtering, no highlight reel.
          </p>
        </div>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          @{GITHUB_USER} &rarr;
        </a>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-surface p-6">
            <div className="text-2xl font-bold text-ink">{item.value}</div>
            <div className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
