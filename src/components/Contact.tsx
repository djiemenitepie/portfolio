const links = [
  { label: "Email", value: "dentech966@gmail.com", href: "mailto:dentech966@gmail.com" },
  { label: "GitHub", value: "github.com/djiemenitepie", href: "https://github.com/djiemenitepie/" },
  {
    label: "LinkedIn",
    value: "in/djiemeni-tepie-dentep",
    href: "https://www.linkedin.com/in/djiemeni-tepie-dentep-2a955b305/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl border-t border-border px-5 py-20 md:px-6 md:py-28">
      <div className="max-w-xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Let&apos;s build something.
        </h2>
        <p className="leading-relaxed text-muted">
          Available for freelance work and full-time roles. The fastest way to reach me is
          email.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-muted">
              {link.label}
            </div>
            <div className="mt-2 text-sm text-ink">{link.value}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
