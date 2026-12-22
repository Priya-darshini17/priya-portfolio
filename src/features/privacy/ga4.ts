import { getPublicClientConfig } from '@/config/env';
import type { PublicClientConfig } from '@/config/env';

const GA_SCRIPT_ID = 'pk-ga4-script';

type GaWindow = Window & {
  dataLayer?: unknown[];
  [key: string]: unknown;
};

/**
 * Consent-gated Google Analytics 4 loader (D-082–D-084).
 * - Never executes before explicit analytics consent is granted.
 * - Never executes if VITE_GA4_MEASUREMENT_ID is unconfigured (PEND-012).
 * - Contact form fields are NEVER forwarded to analytics.
 */
export function syncGa4Consent(
  analyticsGranted: boolean,
  config: PublicClientConfig = getPublicClientConfig(),
): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const measurementId = config.ga4MeasurementId;
  if (!measurementId) {
    return false;
  }

  const gaWin = window as unknown as GaWindow;
  const disableKey = `ga-disable-${measurementId}`;

  if (!analyticsGranted) {
    gaWin[disableKey] = true;
    return false;
  }

  gaWin[disableKey] = false;

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    gaWin.dataLayer = gaWin.dataLayer ?? [];
    gaWin.dataLayer.push(['js', new Date()]);
    gaWin.dataLayer.push(['config', measurementId, { anonymize_ip: true }]);
  }

  return true;
}
