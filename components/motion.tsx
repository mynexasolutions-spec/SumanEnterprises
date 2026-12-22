'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return <motion.div
    className={className}
    initial={false}
    whileInView={reduceMotion ? undefined : { opacity: [0.96, 1], y: [6, 0] }}
    viewport={{ once: true, amount: 0.1, margin: '0px 0px 100px 0px' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >{children}</motion.div>;
}
