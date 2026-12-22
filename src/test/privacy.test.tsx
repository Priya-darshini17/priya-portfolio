import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { STORAGE_KEYS } from '@/constants/site';
import { syncGa4Consent } from '@/features/privacy/ga4';

describe('PORT-006 Privacy Preference Centre & Consent-Gated Analytics', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.getElementById('pk-ga4-script')?.remove();
  });

  it('displays consent banner, supports Accept All, Customize, and Withdraw Consent, and never loads GA4 without Measurement ID', () => {
    render(<App />);

    // Banner visible initially
    expect(screen.getByRole('button', { name: 'Accept All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reject Non-Essential' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Customize' })).toBeInTheDocument();

    // Accept All persists consent and dismisses banner
    fireEvent.click(screen.getByRole('button', { name: 'Accept All' }));
    expect(screen.queryByRole('button', { name: 'Accept All' })).toBeNull();
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.consent) ?? '{}') as {
      analytics?: boolean;
      decided?: boolean;
    };
    expect(saved.analytics).toBe(true);
    expect(saved.decided).toBe(true);

    // GA4 script is NOT injected because VITE_GA4_MEASUREMENT_ID is unconfigured (PEND-012)
    expect(document.getElementById('pk-ga4-script')).toBeNull();

    // Re-open Privacy Preferences from footer and withdraw consent
    fireEvent.click(screen.getByRole('button', { name: 'Privacy Preferences' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Withdraw Analytics Consent' }));

    const afterWithdraw = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.consent) ?? '{}') as {
      analytics?: boolean;
    };
    expect(afterWithdraw.analytics).toBe(false);
  });

  it('gates GA4 script injection strictly behind both explicit consent and configured Measurement ID', () => {
    const configWithId = {
      basePath: '/',
      siteUrl: null,
      ga4MeasurementId: 'G-TEST123456',
      emailJs: { serviceId: null, templateId: null, publicKey: null, isConfigured: false },
    } as const;

    // Rejected consent: must not load script
    expect(syncGa4Consent(false, configWithId)).toBe(false);
    expect(document.getElementById('pk-ga4-script')).toBeNull();

    // Granted consent + configured ID: loads script cleanly
    expect(syncGa4Consent(true, configWithId)).toBe(true);
    expect(document.getElementById('pk-ga4-script')).not.toBeNull();
  });
});
