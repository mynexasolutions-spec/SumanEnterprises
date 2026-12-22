'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | undefined;

    const updateMotion = () => {
      lenis?.destroy();
      lenis = reducedMotion.matches ? undefined : new Lenis({
        autoRaf: true,
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
    };

    updateMotion();
    reducedMotion.addEventListener('change', updateMotion);
    return () => {
      reducedMotion.removeEventListener('change', updateMotion);
      lenis?.destroy();
    };
  }, []);

  return null;
}
