# PORT-006 INTEGRATION GUIDE — EmailJS & Consent-Gated GA4 Setup

**Document ID:** `DOC-PORT006-GUIDE-001`  
**Prompt ID:** `PORT-006-001`  
**Phase:** `PORT-006`  
**Last Updated:** 2026-12-21  

---

## 1. Environment Variables (Public Client Configuration Only)

All Vite variables prefixed with `VITE_` are compiled into the public frontend bundle. **Never** place private keys, account passwords, or secret tokens in `.env.local` or GitHub Actions variables.

```env
# EmailJS Public Identifiers (PEND-013 — Owner Account Required)
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=

# Google Analytics 4 Measurement ID (PEND-012 — Loaded ONLY after explicit consent)
VITE_GA4_MEASUREMENT_ID=
```

---

## 2. Owner Setup Checklist for EmailJS (`PEND-013`)

1. Create an EmailJS account owned by Priyadarshini K. and connect her email service for `priyadarshini172005@gmail.com`.
2. Create an **owner-notification-only** template (do **not** enable visitor auto-reply) referencing these exact 4 template variables sent by `src/features/contact/emailjsService.ts`:
   - `{{from_name}}` — Visitor's trimmed Full Name (Unicode/Tamil supported)
   - `{{reply_to}}` — Visitor's trimmed Email Address
   - `{{subject}}` — Trimmed Subject
   - `{{message}}` — Trimmed Message (`20–2,000` characters)
3. **Provider-Side Abuse Protection (Required):** Because browser-side rate limiting (`3 / 10 min`) is best-effort and not tamper-proof (`D-079`), configure:
   - EmailJS **Allowed Domains / Origin Restrictions** limited strictly to the final GitHub Pages / custom domain origin.
   - EmailJS account monthly quota alerts and rate-limit settings.
4. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to `.env.local` (never committed) for local verification and to GitHub Actions repository variables for deployment.
5. Perform a real live end-to-end delivery test once credentials are configured and mark real email delivery `VERIFIED`.

---

## 3. Owner Setup Checklist for Consent-Gated GA4 (`PEND-012`)

1. Create a GA4 property owned by Priyadarshini K. and copy the `G-XXXXXXXXXX` Measurement ID.
2. Add `VITE_GA4_MEASUREMENT_ID` to environment variables.
3. Verify in browser DevTools Network tab that `googletagmanager.com/gtag/js` does **not** load before clicking **Accept All** or enabling Analytics in **Customize**, and disables cleanly upon **Withdraw Analytics Consent**.
