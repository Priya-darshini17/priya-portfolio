import { STORAGE_KEYS } from '@/constants/site';

export const RATE_LIMIT_MAX_SUBMISSIONS = 3;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export interface RateLimitStatus {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterMinutes: number;
}

/**
 * Reads ONLY numeric submission timestamps from localStorage (never personal info or messages).
 *
 * SECURITY LIMITATION (D-079):
 * Browser-side rate limiting is best-effort for ordinary repeat prevention and is NOT
 * tamper-proof. Complementary provider-side EmailJS domain allowlisting and quotas are required.
 */
function readTimestamps(now: number): number[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.contactRateLimit);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (entry): entry is number =>
        typeof entry === 'number' && Number.isFinite(entry) && now - entry < RATE_LIMIT_WINDOW_MS,
    );
  } catch {
    return [];
  }
}

export function checkContactRateLimit(now = Date.now()): RateLimitStatus {
  const recent = readTimestamps(now);
  if (recent.length < RATE_LIMIT_MAX_SUBMISSIONS) {
    return {
      allowed: true,
      remaining: RATE_LIMIT_MAX_SUBMISSIONS - recent.length,
      retryAfterMinutes: 0,
    };
  }

  const oldest = Math.min(...recent);
  const remainingMs = Math.max(0, RATE_LIMIT_WINDOW_MS - (now - oldest));
  const retryAfterMinutes = Math.max(1, Math.ceil(remainingMs / 60_000));

  return {
    allowed: false,
    remaining: 0,
    retryAfterMinutes,
  };
}

export function recordContactSubmission(now = Date.now()): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const recent = readTimestamps(now);
    recent.push(now);
    window.localStorage.setItem(STORAGE_KEYS.contactRateLimit, JSON.stringify(recent));
  } catch {
    // Ignore storage write failures cleanly.
  }
}
