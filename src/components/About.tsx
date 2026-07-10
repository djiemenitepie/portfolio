import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl border-t border-border px-5 py-20 md:px-6 md:py-28">
      <div className="grid gap-16 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">About</h2>
          <p className="max-w-xl leading-relaxed text-muted">
            I&apos;m a full-stack developer based in Buea, Cameroon, building products
            end-to-end — from the database schema to the pixel-level details of the interface.
          </p>
          <p className="max-w-xl leading-relaxed text-muted">
            Over the past 2+ years I&apos;ve shipped 17+ projects, increasingly working
            alongside AI coding tools as a real part of the process: prompting out first
            drafts, then doing the work of reading, testing, and rewriting until it&apos;s
            actually mine. I care more about a project working correctly under real
            conditions than about how it looks in a screenshot.
          </p>

          <div className="flex gap-10 pt-4">
            <div>
              <div className="text-3xl font-bold text-ink">2+</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                Years experience
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-ink">17+</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                Projects shipped
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src="/dentech-headshot.jpg"
              alt="DenTech"
              fill
              sizes="(min-width: 768px) 320px, 100vw"
              className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
              priority={false}
            />
          </div>
          <div className="absolute bottom-3 left-3 rounded-md bg-canvas/85 px-3 py-1.5 backdrop-blur-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              DenTech · Buea, CM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
