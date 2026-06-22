import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Enerblock-style line mask reveal powered by framer-motion.
 * Each line slides up from beneath an overflow-hidden mask on mount.
 */
export function TextReveal({
  lines,
  as: As = "h1",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  duration = 0.7,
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
  const reduce = useReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBottom: "0.08em" }}
        >
          <motion.span
            className={"block " + (lineClassName ?? "")}
            initial={reduce ? false : { y: "110%" }}
            animate={reduce ? undefined : { y: "0%" }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ willChange: "transform" }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
