/**
 * Confirmed owner identity and technical storage keys from PORT-000 (D-001–D-008).
 * Phone number is strictly excluded per D-007.
 */
export const SITE_IDENTITY = {
  ownerName: 'Priyadarshini K.',
  monogram: 'PK',
  positioning: 'Creative UI/UX Designer & Frontend Developer',
  tagline: 'Designing meaningful digital experiences.',
  location: 'Puducherry, India',
  publicEmail: 'priyadarshini172005@gmail.com',
  resumeHref: '/Priyadarshini_K_Resume.pdf',
  portraitHref: '/priya-photo.jpeg',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/priya-darshini-karthikdasan/',
    github: 'https://github.com/Priya-darshini17',
    behance: 'https://www.behance.net/priyadarshini60',
  },
} as const;

export const STORAGE_KEYS = {
  theme: 'pk-theme',
  locale: 'pk-locale',
  motion: 'pk-motion',
  consent: 'pk-privacy-consent',
  contactRateLimit: 'pk-contact-submissions',
} as const;
