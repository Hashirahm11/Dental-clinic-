import { motion, useReducedMotion } from 'motion/react';
import type { PropsWithChildren } from 'react';

const REVEAL_OFFSET_PX = 16;
const REVEAL_DURATION_SECONDS = 0.45;
const REVEAL_VIEWPORT_MARGIN = '-80px';
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export interface RevealProps extends PropsWithChildren {
  delaySeconds?: number;
  className?: string;
}

export function Reveal({ children, delaySeconds = 0, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: REVEAL_OFFSET_PX }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: REVEAL_VIEWPORT_MARGIN }}
      transition={{
        duration: REVEAL_DURATION_SECONDS,
        delay: delaySeconds,
        ease: EASE_OUT_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}
