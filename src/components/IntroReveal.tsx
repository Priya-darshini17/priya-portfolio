import { useEffect, useState } from 'react';
import { useMotion } from '@/features/motion/MotionProvider';
import { PkMonogram } from './PkMonogram';

const INTRO_SESSION_KEY = 'pk-intro-seen';

/**
 * Refined, non-blocking Opening Identity Reveal (PORT-030).
 * - Displays minimal PK monogram + emerald light sweep for ~680ms on first visit.
 * - Immediately bypassed under prefers-reduced-motion or repeat visits in session.
 * - pointer-events-none during exit so it never delays user interaction.
 */
export function IntroReveal() {
  const { isReduced } = useMotion();
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') {
      return 'done';
    }
    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1') {
        return 'done';
      }
      if (
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return 'done';
      }
    } catch {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (isReduced || phase === 'done') {
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }, 560);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 980);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isReduced, phase]);

  if (isReduced || phase === 'done') {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-canvas)] transition-all duration-500 ease-[var(--ease-cinematic)] ${
        phase === 'exiting' ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="liquid-glass rounded-[var(--radius-lg)] p-4">
          <PkMonogram size="lg" decorative />
        </div>
        <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[var(--color-border)]">
          <div className="animate-intro-beam h-full w-full origin-left bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-mint-highlight)]" />
        </div>
      </div>
    </div>
  );
}
