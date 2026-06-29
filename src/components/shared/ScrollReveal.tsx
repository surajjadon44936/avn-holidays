"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, getMotionTransition } from "@/lib/motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={{ ...getMotionTransition(!!reducedMotion), delay }}
    >
      {children}
    </motion.div>
  );
}
