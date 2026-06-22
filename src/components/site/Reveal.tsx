import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode, ElementType } from "react";

/**
 * Framer-motion reveal — short distance, snappy spring-ish ease.
 * Fires when scrolled into view, once.
 */
export function Reveal({
  children,
  delay = 0,
  as: As = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const MotionTag: any = (motion as any)[As as string] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
