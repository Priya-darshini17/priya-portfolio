import emailjs from '@emailjs/browser';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageToggle, ThemeToggle } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { ContactSection } from '@/sections';
import { CONTACT_MESSAGE_MAX, validateContactForm } from '@/utils/contactValidation';
import { checkContactRateLimit, recordContactSubmission } from '@/utils/rateLimit';

vi.mock('@emailjs/browser', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@emailjs/browser')>();
  return {
    ...actual,
    default: {
      send: vi.fn(),
    },
  };
});

describe('CR-008 Direct Email Contact Section & Historical Utility Preservation', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('data-theme', 'dark');
    vi.clearAllMocks();
  });

  it('renders the verified public email address with accessible mailto: links and zero EmailJS form or network calls', () => {
    const { container } = render(
      <ThemeProvider>
        <LocaleProvider>
          <ContactSection />
        </LocaleProvider>
      </ThemeProvider>,
    );

    // Zero form elements in initial-launch UI (CR-008)
    expect(container.querySelector('form')).toBeNull();

    // Primary "Email Me" CTA link and visible email link both use exact approved mailto URI
    const primaryEmailLink = screen.getByRole('link', {
      name: `Email Me at ${SITE_IDENTITY.publicEmail}`,
    });
    expect(primaryEmailLink).toHaveAttribute('href', `mailto:${SITE_IDENTITY.publicEmail}`);

    const directAddressLink = screen.getByRole('link', { name: SITE_IDENTITY.publicEmail });
    expect(directAddressLink).toHaveAttribute('href', `mailto:${SITE_IDENTITY.publicEmail}`);

    // Keyboard focusable native link & copy button
    primaryEmailLink.focus();
    expect(document.activeElement).toBe(primaryEmailLink);

    const copyBtn = screen.getByRole('button', { name: 'Copy' });
    copyBtn.focus();
    expect(document.activeElement).toBe(copyBtn);

    // Verified social links (LinkedIn, GitHub, Behance) present; Figma Community removed
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
      'href',
      SITE_IDENTITY.socialLinks.linkedin,
    );
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      SITE_IDENTITY.socialLinks.github,
    );
    expect(screen.getByRole('link', { name: /Behance/i })).toHaveAttribute(
      'href',
      SITE_IDENTITY.socialLinks.behance,
    );
    expect(screen.queryByText(/Figma Community/i)).toBeNull();

    // Never invokes EmailJS
    expect(emailjs.send).not.toHaveBeenCalled();

    // Never exposes a phone number
    expect(container.textContent).not.toMatch(/(?<!\d)(\+91[\s-]?)?[6-9]\d{9}(?!\d)/);
  });

  it('supports English and Tamil labels and dark/light theme toggling cleanly', () => {
    render(
      <ThemeProvider>
        <LocaleProvider>
          <LanguageToggle />
          <ThemeToggle />
          <ContactSection />
        </LocaleProvider>
      </ThemeProvider>,
    );

    // English default
    expect(screen.getByRole('heading', { name: 'Email Me Directly' })).toBeInTheDocument();
    expect(screen.getByText('Email Me')).toBeInTheDocument();

    // Switch to Tamil
    fireEvent.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(screen.getByRole('heading', { name: 'நேரடியாக மின்னஞ்சல் அனுப்புங்கள்' })).toBeInTheDocument();
    const taLink = screen.getByRole('link', {
      name: `${SITE_IDENTITY.publicEmail}-க்கு மின்னஞ்சல் அனுப்பு`,
    });
    expect(taLink).toHaveAttribute('href', `mailto:${SITE_IDENTITY.publicEmail}`);

    // Toggle Dark -> Light theme cleanly
    const themeBtn = screen.getByRole('button', { name: /switch to (light|dark) theme/i });
    const before = document.documentElement.getAttribute('data-theme');
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).not.toBe(before);
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it('preserves historical validation and rate-limit utilities for post-launch PEND-013 restoration', () => {
    expect(
      validateContactForm({
        fullName: 'தமிழ் பெயர்',
        email: 'user@example.com',
        subject: 'Project Inquiry',
        message: 'a'.repeat(CONTACT_MESSAGE_MAX + 1),
        honeypot: '',
      }),
    ).toEqual({ message: 'message_too_long' });

    const now = Date.now();
    recordContactSubmission(now - 60_000);
    recordContactSubmission(now - 30_000);
    recordContactSubmission(now - 10_000);
    expect(checkContactRateLimit(now).allowed).toBe(false);
  });
});
