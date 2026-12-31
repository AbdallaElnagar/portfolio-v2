import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Sections assemble into place as they enter the viewport, then stay put.
 * (The previous wrapper faded sections back out while scrolling past them,
 * which made long sections hard to read.)
 */
export const ScrollRevealWrapper = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 56, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full overflow-visible"
    >
      {children}
    </motion.div>
  );
};

export default ScrollRevealWrapper;
