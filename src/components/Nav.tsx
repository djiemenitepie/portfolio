import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 md:px-6">
        <a href="#" className="font-mono text-sm font-medium tracking-tight text-ink">
          <span className="text-accent">&gt;</span> DenTech
        </a>
        <div className="flex items-center gap-6">
          <a href="#work" className="hidden font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-ink sm:inline">
            Work
          </a>
          <a href="#about" className="hidden font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-ink sm:inline">
            About
          </a>
          <a
            href="#contact"
            className="rounded-md bg-cta px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-cta-ink transition-opacity hover:opacity-90"
          >
            Contact
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
