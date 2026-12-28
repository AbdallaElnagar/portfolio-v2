import { useEffect, useState, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Shared cinematic effects for the IT identity.
 * Deep navy + cyan/blue (matching the AE letters), glass, glitch, blur reveals.
 * All motion respects prefers-reduced-motion / coarse pointers.
 */

export const blurReveal = {
  initial: { opacity: 0, y: 28, filter: 'blur(10px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

export const staggerParent = {
  initial: 'initial',
  whileInView: 'whileInView',
  viewport: { once: true, margin: '-60px' },
  variants: {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.09 } },
  },
};

export const staggerChild = {
  initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
  whileInView: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Heading with RGB-split glitch slices (cyan / blue layers, see .it-glitch). */
export function GlitchHeading({
  text, as: Tag = 'h2', className = '',
}: { text: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag className={`it-glitch ${className}`} data-text={text}>
      {text}
    </Tag>
  );
}

/** Cycles role phrases with a typewriter + blinking caret. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setChars(phrases[0]?.length ?? 0);
      return;
    }
    const current = phrases[index % phrases.length] ?? '';
    let delay = deleting ? 32 : 68;
    if (!deleting && chars === current.length) delay = 1900;
    if (deleting && chars === 0) delay = 350;
    const id = setTimeout(() => {
      if (!deleting && chars === current.length) setDeleting(true);
      else if (deleting && chars === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setChars((c) => c + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [chars, deleting, index, phrases]);

  const current = phrases[index % phrases.length] ?? '';
  return (
    <span aria-label={current}>
      <span aria-hidden>{current.slice(0, chars)}</span>
      <span aria-hidden className="it-caret" />
    </span>
  );
}

/** Custom cursor: trailing ring + dot, expands over interactive elements. */
export function CursorRing() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(Boolean(t?.closest('a, button, [role="tab"], input, textarea, select')));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = pressed ? 26 : hovering ? 56 : 36;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full border border-cyan-300/70 md:block"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size, opacity: hovering ? 1 : 0.75 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-1.5 w-1.5 rounded-full bg-cyan-300 md:block"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  );
}

export function GlassCard({
  children, className = '',
}: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-3xl border border-cyan-300/15 bg-white/[0.04] shadow-[0_24px_60px_rgba(2,6,23,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/40 ${className}`}
    >
      {children}
    </div>
  );
}
