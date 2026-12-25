import { useEffect, useRef, useState } from 'react';

function isReducedMotionActive(): boolean {
  if (typeof document !== 'undefined') {
    if (document.documentElement.getAttribute('data-motion') === 'reduced') {
      return true;
    }
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

/**
 * Progressive scroll-triggered reveal hook.
 * Safe for both full App renders and standalone section unit tests without requiring
 * MotionProvider. Resolves immediately to visible under reduced-motion or jsdom.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState<boolean>(
    () =>
      isReducedMotionActive() ||
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (revealed || isReducedMotionActive()) {
      setRevealed(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [revealed]);

  return { ref, revealed };
}
