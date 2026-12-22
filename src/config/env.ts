export interface PublicClientConfig {
  readonly basePath: string;
  readonly siteUrl: string | null;
  readonly ga4MeasurementId: string | null;
  readonly emailJs: {
    readonly serviceId: string | null;
    readonly templateId: string | null;
    readonly publicKey: string | null;
    readonly isConfigured: boolean;
  };
}

function normalizeOptionalEnv(value: string | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Reads only public, non-secret VITE_* client configuration.
 * Never embeds or expects private credentials in the browser bundle.
 */
export function getPublicClientConfig(
  env: Partial<ImportMetaEnv> = import.meta.env,
): PublicClientConfig {
  const serviceId = normalizeOptionalEnv(env.VITE_EMAILJS_SERVICE_ID);
  const templateId = normalizeOptionalEnv(env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = normalizeOptionalEnv(env.VITE_EMAILJS_PUBLIC_KEY);

  return {
    basePath: normalizeOptionalEnv(env.VITE_BASE_PATH) ?? '/',
    siteUrl: normalizeOptionalEnv(env.VITE_SITE_URL),
    ga4MeasurementId: normalizeOptionalEnv(env.VITE_GA4_MEASUREMENT_ID),
    emailJs: {
      serviceId,
      templateId,
      publicKey,
      isConfigured: Boolean(serviceId && templateId && publicKey),
    },
  };
}
