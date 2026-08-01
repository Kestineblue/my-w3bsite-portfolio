type Props = { label?: string; className?: string; tone?: "default" | "invert" };

/** On-brand three-dot technical loader. */
export function DotLoader({ label, className = "", tone = "default" }: Props) {
  const dot = tone === "invert" ? "bg-background" : "bg-primary";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} role="status" aria-live="polite">
      <span className="inline-flex items-end gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 ${dot} dot-pulse`}
            style={{ animationDelay: `${i * 0.14}s` }}
          />
        ))}
      </span>
      {label && <span className="text-[10px] uppercase tracking-[0.22em]">{label}</span>}
    </span>
  );
}
