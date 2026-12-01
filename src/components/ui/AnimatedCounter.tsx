import React, { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import { useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  decimals = 0,
  duration = 1.6,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || prefersReducedMotion) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span ref={containerRef} className={className}>
        {prefix}
        {end.toFixed(decimals)}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={containerRef} className={className}>
      {hasEntered ? (
        <CountUp
          end={end}
          decimals={decimals}
          duration={duration}
          prefix={prefix}
          suffix={suffix}
        />
      ) : (
        `${prefix}${(0).toFixed(decimals)}${suffix}`
      )}
    </span>
  );
};
