import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<HTMLMotionProps<'button'>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  Omit<HTMLMotionProps<'a'>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-solar text-navy font-semibold hover:bg-solar-hover shadow-sm hover:shadow-glow focus-visible:ring-2 focus-visible:ring-solar',
  secondary:
    'bg-forest text-softwhite hover:bg-forest-light dark:bg-lightgreen dark:text-navy dark:hover:bg-softwhite font-semibold shadow-sm',
  outline:
    'border border-forest/30 text-forest hover:bg-forest/5 dark:border-lightgreen/30 dark:text-softwhite dark:hover:bg-softwhite/10 font-medium',
  ghost:
    'text-navy hover:bg-forest/5 dark:text-softwhite dark:hover:bg-softwhite/10 font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-sm rounded-xl',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base rounded-xl',
  lg: 'min-h-[50px] px-7 py-3.5 text-base rounded-2xl',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();
  const classes = `inline-flex items-center justify-center gap-2 transition-colors duration-200 select-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.18 },
      };

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <motion.a href={href} className={classes} {...motionProps} {...anchorProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...(rest as HTMLMotionProps<'button'>)}>
      {children}
    </motion.button>
  );
};
