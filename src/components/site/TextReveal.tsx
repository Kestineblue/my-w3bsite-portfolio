import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Enerblock-style text reveal: each line slides up from beneath an
 * overflow-hidden mask with a subtle stagger.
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
          <motion.span
            className={"block will-change-transform " + (lineClassName ?? "")}
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
