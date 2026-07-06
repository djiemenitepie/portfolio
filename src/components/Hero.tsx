export default function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-6 md:pb-28 md:pt-24">
      <div className="space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Available for serious inquiries
          </span>
        </div>

        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
          Full-stack development, with the model kept honestly in the loop.
        </h1>

        <p className="max-w-lg text-lg leading-relaxed text-muted">
          I&apos;m DenTech, a full-stack developer based in Buea, Cameroon. I build products
          end-to-end and use AI coding tools as a real part of the process — not a shortcut
          around understanding the code.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#work"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            View work
          </a>
          <a
            href="#contact"
            className="rounded-md border border-border px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="ml-3 font-mono text-xs text-muted">profile.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-muted">
          <code>
            <span className="text-accent">const</span> developer = {"{"}
            {"\n"}  name: <span className="text-ink">&quot;DenTech&quot;</span>,
            {"\n"}  role: <span className="text-ink">&quot;Full-Stack Developer&quot;</span>,
            {"\n"}  location: <span className="text-ink">&quot;Buea, Cameroon&quot;</span>,
            {"\n"}  experience: <span className="text-ink">&quot;2+ years&quot;</span>,
            {"\n"}  shipped: <span className="text-ink">&quot;17+ projects&quot;</span>,
            {"\n"}{"}"};
          </code>
        </pre>
      </div>
    </section>
  );
}
