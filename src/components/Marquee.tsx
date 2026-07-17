const items = [
  "FULL-STACK DEVELOPMENT",
  "AI-ASSISTED CODING",
  "REACT & NEXT.JS",
  "NODE.JS & EXPRESS",
  "BUEA, CAMEROON",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-b border-border bg-surface">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0" aria-hidden={copyIndex === 1}>
            {items.map((item, index) => (
              <span
                key={`${copyIndex}-${index}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted"
              >
                {item}
                <span className="text-accent">&#10022;</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
