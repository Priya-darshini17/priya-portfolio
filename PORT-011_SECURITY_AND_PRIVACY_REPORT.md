# PORT-011 SECURITY & PRIVACY RELEASE REPORT — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-PORT011-SEC-001`  
**Phase:** `PORT-011` — Final Production Readiness & Launch Governance  
**Prompt ID:** `PORT-011-001`  
**Date:** 2026-12-21  
**Status:** **Codebase & Dependency Security `VERIFIED` — Live EmailJS & GA4 Integrations `BLOCKED` (`PEND-012`, `PEND-013`)**

---

## 1. Security Release Audit Checklist

| Control | Result | Verification Evidence |
|---|---|---|
| **Zero Exposed Secrets / Private Keys** | **`VERIFIED`** | Regex scan across `src/` (excluding unit-test mocks) and `dist/` confirmed `0` real API keys, tokens, EmailJS keys, or GA4 IDs (only false-positive CSS class `bg-transparent` inspected and cleared). `.env.local` is gitignored. |
| **Zero Private Phone Number Exposure (`D-007`)** | **`VERIFIED`** | Regex scan across `src/` (`0` matches), `index.html` (`0` matches), `dist/index.html` and `dist/assets/index-*.js` (`0` matches), and all governance docs confirmed zero private phone numbers. |
| **Dependency Vulnerabilities** | **`VERIFIED`** | `npm audit` exited `0` (`found 0 vulnerabilities` across `280` packages). CI enforces `npm audit --audit-level=high`. |
| **External Link & URL Safety (`D-098`)** | **`VERIFIED`** | `src/utils/url.ts` validates `http:`/`https:` schemes only (blocking `javascript:` / `data:` URLs); external links enforce `target="_blank" rel="noopener noreferrer"`. |
| **Referrer & Browser Security Headers (`ISS-003`)** | **`VERIFIED`** (within GitHub Pages limits) | `<meta name="referrer" content="strict-origin-when-cross-origin">` in `index.html`; GitHub Pages enforces HTTPS automatically. Custom HTTP response headers are unsupported by GitHub Pages and remain documented in `ISS-003`. |
| **Production Source Maps** | **`VERIFIED`** | `vite.config.ts` sets `sourcemap: false` so raw TypeScript source maps are not publicly served. |
| **No Unexpected Third-Party Scripts** | **`VERIFIED`** | Only Google Fonts stylesheet and consent-gated GA4 (`gtag.js`, inactive unless `VITE_GA4_MEASUREMENT_ID` is configured AND visitor explicitly grants analytics consent). |

---

## 2. Contact Form & EmailJS Security Boundary (`PEND-013`)

- **Client-Side Validation (`src/utils/contactValidation.ts`):** Enforces 4 required fields, Unicode/Tamil name support, email syntax check, and 20–2,000 character message limits without silent truncation.
- **Abuse Mitigation & Honest Limitations (`ISS-002`):**
  - Honeypot field rejects automated bot submissions silently without exposing detection logic.
  - Sliding-window rate limit (`3` submissions per `10` minutes in browser storage, storing numeric timestamps only — zero PII) prevents ordinary rapid resubmissions.
  - **Documented Limitation:** Browser-side throttling is best-effort and **not** tamper-proof. Real abuse defense relies on EmailJS dashboard **Origin / Domain Allowlisting**, template constraints, and account quotas.
- **Data Handling:** No message contents or visitor PII are logged to `console` or sent to analytics. Raw provider errors are never exposed to visitors. Owner notification only (no automatic visitor acknowledgment).
- **Release Gate:** **`BLOCKED`** (`PEND-013`) until owner configures real EmailJS identifiers, domain allowlist, and verifies a live delivery to `priyadarshini172005@gmail.com`.

---

## 3. Privacy & Consent-Gated Analytics Audit (`PEND-012`)

- **Default State:** Non-essential analytics default to **OFF** (`analytics: false`) prior to explicit visitor decision.
- **User Controls (`PrivacyPreferenceCentre.tsx`):** Bilingual banner & modal supporting **Accept All**, **Reject Non-Essential**, **Customize**, and **Withdraw Consent** (re-openable from Footer at any time).
- **GA4 Isolation (`src/features/privacy/ga4.ts`):**
  - Verified in `src/test/privacy.test.tsx` and `src/test/integration.test.tsx`: zero GA4 script injection before consent, immediate `window['ga-disable-<ID>'] = true` on withdrawal, and zero contact-form PII in `window.dataLayer`.
- **Release Gate:** **`BLOCKED`** (`PEND-012`) until owner supplies the real GA4 Measurement ID and verifies live consent gating in a browser network panel.
