import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-start max-w-2xl';

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
      className={`${alignmentClasses} mb-10 sm:mb-12 lg:mb-16 ${className}`}
    >
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide bg-lightgreen/90 text-forest dark:bg-forest/80 dark:text-solar border border-forest/10 dark:border-solar/25 mb-4">
        <span className="w-2 h-2 rounded-full bg-orange-warm" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-navy dark:text-softwhite leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-navy/75 dark:text-lightgreen/85 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
