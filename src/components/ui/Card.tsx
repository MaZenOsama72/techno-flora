import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  delay?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = true,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }
      }
      whileHover={hoverable && !prefersReducedMotion ? { y: -4 } : undefined}
      className={`rounded-2xl border border-forest/10 dark:border-lightgreen/15 bg-white/90 dark:bg-navy-light/55 backdrop-blur-sm shadow-soft dark:shadow-soft-dark transition-shadow duration-300 ${
        hoverable ? 'hover:shadow-lg hover:border-solar/40 dark:hover:border-solar/40' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};
