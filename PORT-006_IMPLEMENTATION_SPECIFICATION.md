# PORT-006 IMPLEMENTATION SPECIFICATION — Contact System, EmailJS & Privacy-Conscious Functionality

**Document ID:** `DOC-PORT006-001`  
**Prompt ID:** `PORT-006-001`  
**Phase:** `PORT-006`  
**Status:** `VERIFIED (CODE & MOCKS) / BLOCKED (REAL EMAILJS DELIVERY — PEND-013)`  
**Last Updated:** 2026-12-21  
**Baseline:** `PORT-000`–`PORT-005` (`APPROVED`), `DD-001`–`DD-012` (`APPROVED`), `AD-001`–`AD-009` (`APPROVED`)  

---

## 1. Granular Verification Matrix (Honest Status Separation)

| Verification Claim | Status | Evidence / Blocker |
|---|---|---|
| Contact Section UI & 4-field Form Implementation | `VERIFIED` | `src/sections/ContactSection.tsx`, `src/utils/contactValidation.ts`, `contact.test.tsx` |
| Mock EmailJS Integration & Failure/Retry Handling | `VERIFIED` | `src/features/contact/emailjsService.ts` tested with mocked `@emailjs/browser` |
| Browser-Side Rate Limiting (`3 / 10 min`) & Honeypot | `VERIFIED` | `src/utils/rateLimit.ts`, `contact.test.tsx` (explicitly documented as non-tamper-proof) |
| Bilingual Privacy Preference Centre & Consent-Gated GA4 | `VERIFIED` | `PrivacyProvider.tsx`, `PrivacyPreferenceCentre.tsx`, `ga4.ts`, `privacy.test.tsx` |
| EmailJS Owner Credentials Configured (`PEND-013`) | `BLOCKED` | Owner has not yet supplied `VITE_EMAILJS_SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY` |
| Real EmailJS Live Delivery Tested | `BLOCKED` | Blocked on `PEND-013`; mocked tests are **not** presented as proof of live delivery |
| GA4 Live Measurement ID Configured (`PEND-012`) | `BLOCKED` | Owner has not yet supplied `VITE_GA4_MEASUREMENT_ID` |
| Full WCAG 2.2 AA Browser / Axe / Screen-Reader Audit | `NOT_STARTED` | Scheduled for final QA/audit phase |

---

## 2. Implemented Contact & Privacy Architecture

- **Contact Section (`src/sections/ContactSection.tsx`):** Split-screen `5/7` layout pairing public email (`priyadarshini172005@gmail.com` with copy button), Puducherry location, availability, and pending social platforms (zero phone number per `D-007`) with the 4-field accessible form (`Full Name`, `Email Address`, `Subject`, `Message`).
- **Validation (`src/utils/contactValidation.ts`):** Trims inputs, rejects empty/whitespace-only values, supports full international Unicode/Tamil names, validates email syntax (without claiming mailbox existence), enforces `20–2,000` character message bounds with live counter, never silently truncates, and moves focus to the first invalid field.
- **Submission UX:** Loading state disables submit and prevents duplicate concurrent requests; confirmed success resets form and counter; failure preserves all entered values and offers inline retry; owner notification only (no automatic visitor acknowledgment).
- **Abuse Controls:** Hidden honeypot field (`aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`) + browser-side sliding window (`3` submissions / `10` min storing numeric timestamps only — never storing messages or personal data). Explicitly documented as best-effort, not tamper-proof (`D-079`).
- **Privacy Preference Centre (`PrivacyProvider.tsx`, `PrivacyPreferenceCentre.tsx`, `ga4.ts`):** Bilingual banner + accessible `Esc`-dismissible modal supporting Accept All, Reject Non-Essential, Customise, and Withdraw Consent, re-openable from the footer. Contact form submission is completely independent of analytics consent and never forwards form data to analytics.
