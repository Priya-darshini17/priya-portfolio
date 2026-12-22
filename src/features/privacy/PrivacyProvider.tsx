import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS } from '@/constants/site';
import { syncGa4Consent } from './ga4';

export interface PrivacyConsentState {
  readonly essential: true;
  readonly analytics: boolean;
  readonly decided: boolean;
  readonly updatedAt: string | null;
}

export interface PrivacyContextValue {
  readonly consent: PrivacyConsentState;
  readonly isModalOpen: boolean;
  readonly openPreferences: () => void;
  readonly closePreferences: () => void;
  readonly acceptAll: () => void;
  readonly rejectNonEssential: () => void;
  readonly saveCustomPreferences: (analytics: boolean) => void;
  readonly withdrawConsent: () => void;
}

const DEFAULT_CONSENT: PrivacyConsentState = {
  essential: true,
  analytics: false,
  decided: false,
  updatedAt: null,
};

const PrivacyContext = createContext<PrivacyContextValue | null>(null);

function readStoredConsent(): PrivacyConsentState {
  if (typeof window === 'undefined') {
    return DEFAULT_CONSENT;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.consent);
    if (!raw) {
      return DEFAULT_CONSENT;
    }
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'analytics' in parsed &&
      'decided' in parsed
    ) {
      const record = parsed as Record<string, unknown>;
      return {
        essential: true,
        analytics: Boolean(record.analytics),
        decided: Boolean(record.decided),
        updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : null,
      };
    }
  } catch {
    // Ignore storage read failures cleanly.
  }
  return DEFAULT_CONSENT;
}

function persistConsent(state: PrivacyConsentState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEYS.consent, JSON.stringify(state));
  } catch {
    // Ignore storage write failures cleanly.
  }
}

export interface PrivacyProviderProps {
  readonly children: ReactNode;
}

export function PrivacyProvider({ children }: PrivacyProviderProps) {
  const [consent, setConsent] = useState<PrivacyConsentState>(() => readStoredConsent());
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    syncGa4Consent(consent.decided && consent.analytics);
  }, [consent.analytics, consent.decided]);

  const updateConsent = useCallback((analytics: boolean, decided = true) => {
    const next: PrivacyConsentState = {
      essential: true,
      analytics,
      decided,
      updatedAt: new Date().toISOString(),
    };
    setConsent(next);
    persistConsent(next);
    setIsModalOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    updateConsent(true, true);
  }, [updateConsent]);

  const rejectNonEssential = useCallback(() => {
    updateConsent(false, true);
  }, [updateConsent]);

  const saveCustomPreferences = useCallback(
    (analytics: boolean) => {
      updateConsent(analytics, true);
    },
    [updateConsent],
  );

  const withdrawConsent = useCallback(() => {
    updateConsent(false, true);
  }, [updateConsent]);

  const openPreferences = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const value = useMemo<PrivacyContextValue>(
    () => ({
      consent,
      isModalOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectNonEssential,
      saveCustomPreferences,
      withdrawConsent,
    }),
    [
      consent,
      isModalOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectNonEssential,
      saveCustomPreferences,
      withdrawConsent,
    ],
  );

  return <PrivacyContext.Provider value={value}>{children}</PrivacyContext.Provider>;
}

export function usePrivacy(): PrivacyContextValue {
  const ctx = useContext(PrivacyContext);
  if (!ctx) {
    throw new Error('usePrivacy must be used within a PrivacyProvider.');
  }
  return ctx;
}
