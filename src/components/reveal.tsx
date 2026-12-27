"use client";

import { MotionConfig, motion } from "framer-motion";

/** A small upward settle as a block enters view. Content is always visible, even without JavaScript. */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "0px 0px -80px 0px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
