import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  ariaLabel?: string;
}

/**
 * A call-to-action that leans a few pixels toward the cursor and springs
 * back on leave. Touch devices and reduced-motion users get a plain button.
 */
export const MagneticButton = ({
  children,
  className = '',
  onClick,
  href,
  ariaLabel,
}: MagneticButtonProps) => {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 16, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 180, damping: 16, mass: 0.35 });

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - (rect.left + rect.width / 2)) * 0.18);
    rawY.set((event.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const shared = {
    className,
    style: { x, y },
    onMouseMove: handleMove,
    onMouseLeave: reset,
    whileTap: { scale: 0.97 },
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} {...shared}>
      {children}
    </motion.button>
  );
};

export default MagneticButton;
