import emailjs from '@emailjs/browser';
import { getPublicClientConfig } from '@/config/env';
import type { PublicClientConfig } from '@/config/env';

export interface ContactSubmissionPayload {
  readonly fullName: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactDeliveryResult =
  { readonly ok: true } | { readonly ok: false; readonly code: 'not_configured' | 'send_failed' };

/**
 * Clean EmailJS client-side integration boundary (D-075, D-080).
 * - Sends ONLY the 4 approved fields for owner notification (no visitor auto-reply).
 * - Never logs message contents, emails, names, or provider credentials.
 * - Never exposes raw provider error strings to visitors.
 */
export async function sendContactNotification(
  payload: ContactSubmissionPayload,
  config: PublicClientConfig = getPublicClientConfig(),
): Promise<ContactDeliveryResult> {
  const { serviceId, templateId, publicKey, isConfigured } = config.emailJs;

  if (!isConfigured || !serviceId || !templateId || !publicKey) {
    return { ok: false, code: 'not_configured' };
  }

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: payload.fullName.trim(),
        reply_to: payload.email.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
      },
      { publicKey },
    );

    if (response.status >= 200 && response.status < 300) {
      return { ok: true };
    }
    return { ok: false, code: 'send_failed' };
  } catch {
    return { ok: false, code: 'send_failed' };
  }
}
