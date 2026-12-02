"use client";

import { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/lib/motion";

interface Props {
  children: ReactNode;
  className?: string;
}

/** Fades content up once when it scrolls into view. Respects reduced motion. */
export default function Reveal({ children, className }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
