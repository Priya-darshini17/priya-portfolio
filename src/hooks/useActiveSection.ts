import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible section ID for sticky navigation active state.
 */
export function useActiveSection(sectionIds: readonly string[], fallbackId = 'home'): string {
  const [activeId, setActiveId] = useState<string>(fallbackId);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topEntry = visible[0];
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => {
      observer.observe(el);
    });

    const onScrollTop = () => {
      if (window.scrollY < 120) {
        setActiveId(fallbackId);
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    onScrollTop();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [sectionIds, fallbackId]);

  return activeId;
}
