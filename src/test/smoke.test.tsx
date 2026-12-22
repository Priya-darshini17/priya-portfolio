import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { getPublicClientConfig } from '@/config/env';
import { SITE_IDENTITY } from '@/constants/site';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/types/locale';

describe('PORT-002 technical foundation smoke tests', () => {
  it('renders the minimal application shell with confirmed owner identity', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(SITE_IDENTITY.ownerName);
    expect(screen.getByText(SITE_IDENTITY.positioning)).toBeInTheDocument();
  });

  it('defaults public client configuration safely when env vars are unset', () => {
    const config = getPublicClientConfig({});
    expect(config.basePath).toBe('/');
    expect(config.siteUrl).toBeNull();
    expect(config.ga4MeasurementId).toBeNull();
    expect(config.emailJs.isConfigured).toBe(false);
  });

  it('enforces English as default locale and supports English + Tamil', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(SUPPORTED_LOCALES).toEqual(['en', 'ta']);
  });
});
