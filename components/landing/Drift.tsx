"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Scroll movement. "pass" (default): the element travels against the scroll while it crosses the screen, so cards at
   different speeds slide past each other; with a `side` (-1 left, 1 right) it also flies in from that edge and back out. "hero": the element rises and fades as the page is scrolled away from the top.
   Visitors who ask for reduced motion get a still page. */
export function Drift({
  children,
  className,
  speed = 1,
  mode = "pass",
  side = 0,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  mode?: "pass" | "hero";
  side?: -1 | 0 | 1;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  /* phones show the cards in a tight two-column grid, so they travel much less there */
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const q = matchMedia("(min-width: 1024px)");
    const update = () => setWide(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  const k = wide ? 1 : 0.2;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mode === "hero" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [0, -140 * speed] : [900 * speed * k, -900 * speed * k]);
  const x = useTransform(scrollYProgress, [0, 0.45, 0.6, 1], [side * 320 * k, 0, 0, side * 220 * k]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], mode === "hero" ? [1, 0.15] : [1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], mode === "hero" ? [1, 0.97, 0.94] : [0.88, 1.04, 0.88]);
  const rotate = useTransform(scrollYProgress, [0, 1], mode === "hero" ? [0, 0] : [-40 * speed, 40 * speed]);

  return (
    <motion.div ref={ref} className={className} style={still ? undefined : { x, y, opacity, scale, rotate }}>
      {children}
    </motion.div>
  );
}
