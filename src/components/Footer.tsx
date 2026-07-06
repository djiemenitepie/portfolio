export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-muted sm:flex-row md:px-6">
        <span>© {new Date().getFullYear()} DenTech</span>
        <div className="flex gap-6">
          <a href="mailto:dentech966@gmail.com" className="transition-colors hover:text-ink">
            Email
          </a>
          <a href="https://github.com/djiemenitepie/" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/djiemeni-tepie-dentep-2a955b305/"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
