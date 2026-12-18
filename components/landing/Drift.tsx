"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Scroll movement. "pass" (default): the element drifts against the scroll while it crosses the screen, so cards at
   different speeds slide past each other. "hero": the element rises and fades as the page is scrolled away from the top.
   Visitors who ask for reduced motion get a still page. */
export function Drift({
  children,
  className,
  speed = 1,
  mode = "pass",
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  mode?: "pass" | "hero";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mode === "hero" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [0, -140 * speed] : [260 * speed, -260 * speed]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], mode === "hero" ? [1, 0.15] : [1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], mode === "hero" ? [1, 0.97, 0.94] : [0.88, 1.04, 0.88]);
  const rotate = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [0, 0] : [-22 * speed, 22 * speed]);

  return (
    <motion.div ref={ref} className={className} style={still ? undefined : { y, opacity, scale, rotate }}>
      {children}
    </motion.div>
  );
}
