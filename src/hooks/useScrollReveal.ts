import { useReducedMotion } from 'framer-motion';

/**
 * Provides consistent, mobile-friendly Framer Motion reveal presets
 * that automatically disable motion when prefers-reduced-motion is enabled.
 */
export function useScrollReveal(delay = 0) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
}
