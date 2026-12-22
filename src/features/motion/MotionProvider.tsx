import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS } from '@/constants/site';
import type { MotionPreference } from '@/types/locale';

export interface MotionContextValue {
  readonly preference: MotionPreference;
  readonly isReduced: boolean;
  readonly setPreference: (next: MotionPreference) => void;
  readonly toggleReducedMotion: () => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

function readInitialMotionPreference(): MotionPreference {
  if (typeof window === 'undefined') {
    return 'system';
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.motion);
    if (stored === 'system' || stored === 'reduced' || stored === 'full') {
      return stored;
    }
  } catch {
    // Ignore storage read restrictions.
  }
  return 'system';
}

function readSystemReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface MotionProviderProps {
  readonly children: ReactNode;
  readonly initialPreference?: MotionPreference;
}

export function MotionProvider({ children, initialPreference }: MotionProviderProps) {
  const [preference, setPreferenceState] = useState<MotionPreference>(
    () => initialPreference ?? readInitialMotionPreference(),
  );
  const [systemReduced, setSystemReduced] = useState<boolean>(() => readSystemReducedMotion());

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event: MediaQueryListEvent) => {
      setSystemReduced(event.matches);
    };
    mq.addEventListener('change', handler);
    return () => {
      mq.removeEventListener('change', handler);
    };
  }, []);

  const isReduced = preference === 'reduced' || (preference === 'system' && systemReduced);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }
    if (isReduced) {
      document.documentElement.setAttribute('data-motion', 'reduced');
    } else if (preference === 'full') {
      document.documentElement.setAttribute('data-motion', 'full');
    } else {
      document.documentElement.removeAttribute('data-motion');
    }
  }, [isReduced, preference]);

  const setPreference = useCallback((next: MotionPreference) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.motion, next);
    } catch {
      // Ignore storage write restrictions.
    }
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setPreference(isReduced ? 'full' : 'reduced');
  }, [isReduced, setPreference]);

  const value = useMemo<MotionContextValue>(
    () => ({ preference, isReduced, setPreference, toggleReducedMotion }),
    [preference, isReduced, setPreference, toggleReducedMotion],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error('useMotion must be used within a MotionProvider.');
  }
  return ctx;
}
