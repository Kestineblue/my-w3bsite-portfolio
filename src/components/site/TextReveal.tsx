import type { ReactNode } from "react";

/**
 * Enerblock-style line mask reveal. Pure CSS — no framer-motion.
 * Each line slides up from beneath an overflow-hidden mask on mount.
 */
export function TextReveal({
  lines,
  as: As = "h1",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  duration = 0.9,
}: {
  lines: ReactNode[];
  as?: any;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}) {
  const Tag: any = As;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBottom: "0.08em" }}
        >
          <span
            className={"text-reveal-line block " + (lineClassName ?? "")}
            style={{
              animationDuration: `${duration}s`,
              animationDelay: `${delay + i * stagger}s`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
