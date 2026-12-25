import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { PrivacyPreferenceCentre } from '@/components';
import { STORAGE_KEYS } from '@/constants/site';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import { syncGa4Consent } from '@/features/privacy/ga4';
import { PrivacyProvider, usePrivacy } from '@/features/privacy/PrivacyProvider';

function PrivacyHarness() {
  const { openPreferences } = usePrivacy();
  return (
    <>
      <button type="button" onClick={openPreferences}>
        Privacy Preferences
      </button>
      <PrivacyPreferenceCentre />
    </>
  );
}

describe('PORT-006 Privacy Preference Centre & Consent-Gated Analytics', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.getElementById('pk-ga4-script')?.remove();
  });

  it('omits the privacy popup/banner from the main portfolio App while keeping GA4 strictly unloaded', () => {
    render(<App />);

    expect(screen.queryByRole('button', { name: 'Accept All' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Privacy Preferences' })).toBeNull();
    expect(document.getElementById('pk-ga4-script')).toBeNull();
  });

  it('retains working PrivacyPreferenceCentre component in isolation if analytics are ever re-enabled', () => {
    render(
      <LocaleProvider>
        <PrivacyProvider>
          <PrivacyHarness />
        </PrivacyProvider>
      </LocaleProvider>,
    );

    expect(screen.getByRole('button', { name: 'Accept All' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Accept All' }));
    expect(screen.queryByRole('button', { name: 'Accept All' })).toBeNull();

    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.consent) ?? '{}') as {
      analytics?: boolean;
      decided?: boolean;
    };
    expect(saved.analytics).toBe(true);
    expect(saved.decided).toBe(true);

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
