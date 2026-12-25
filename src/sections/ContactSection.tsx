import { ArrowUpRight, Check, Copy, Mail, Shield } from 'lucide-react';
import { useState } from 'react';
import { Button, Container, Magnetic, Reveal, SectionHeading, TextLink } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

const VERIFIED_SOCIAL_LINKS = [
  { label: 'LinkedIn', href: SITE_IDENTITY.socialLinks.linkedin },
  { label: 'GitHub', href: SITE_IDENTITY.socialLinks.github },
  { label: 'Behance', href: SITE_IDENTITY.socialLinks.behance },
] as const;

/**
 * Floating Emerald-Glass Contact Sanctuary (PORT-030).
 * Replaces ordinary contact cards with an ambient-lit translucent glass panel,
 * magnetic mailto: CTA, smooth copy-email interaction, and verified social controls.
 */
export function ContactSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mailtoHref = `mailto:${SITE_IDENTITY.publicEmail}`;

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && 'clipboard' in navigator) {
      void navigator.clipboard.writeText(SITE_IDENTITY.publicEmail).then(() => {
        setCopiedEmail(true);
        window.setTimeout(() => {
          setCopiedEmail(false);
        }, 2500);
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--color-border)] py-24 sm:py-32"
    >
      <Container className="relative z-10">
        <Reveal>
          <div className="liquid-glass-strong relative overflow-hidden rounded-[var(--radius-xl)] p-7 sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-55 blur-3xl"
              style={{ background: 'var(--color-studio-glow)' }}
            />

            <div className="relative z-10 space-y-10">
              {/* Top Heading & Editorial Invitation */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <SectionHeading
                    id="contact-heading"
                    index="07"
                    eyebrow={dict.contact.eyebrow}
                    title={dict.contact.title}
                    subtitle={dict.contact.subtitle}
                  />
                </div>
                <div className="lg:col-span-5">
                  <p className="type-body-lg text-[var(--color-text-secondary)]">
                    {dict.contact.direct.invitation}
                  </p>
                </div>
              </div>

              {/* Direct Email Interactive Showcase */}
              <div className="space-y-6 border-y border-[var(--color-border)] py-10">
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-accent-text)] uppercase">
                    {dict.contact.publicEmailLabel}
                  </p>
                  <h3 className="type-h3 text-[var(--color-text-primary)]">
                    {dict.contact.direct.cardTitle}
                  </h3>
                  <div className="pt-1">
                    <TextLink
                      href={mailtoHref}
                      className="editorial-underline inline-block font-[var(--font-display)] text-xl font-semibold break-all text-[var(--color-text-primary)] no-underline hover:text-[var(--color-accent-text)] sm:text-3xl lg:text-4xl"
                    >
                      {SITE_IDENTITY.publicEmail}
                    </TextLink>
                  </div>
                  <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                    {dict.contact.direct.cardDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <Magnetic className="w-full sm:w-auto">
                    <a
                      href={mailtoHref}
                      aria-label={dict.contact.direct.actionAriaLabel}
                      className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[var(--radius-pill)] bg-[var(--color-accent-primary)] px-8 py-3.5 text-sm font-semibold tracking-wide text-[var(--color-accent-foreground)] shadow-[var(--shadow-elevated)] transition-all duration-[var(--duration-fast)] hover:bg-[var(--color-accent-hover)] sm:w-auto"
                    >
                      <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                      <span>{dict.contact.direct.actionLabel}</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </Magnetic>

                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={handleCopyEmail}
                    leftIcon={
                      copiedEmail ? (
                        <Check size={16} strokeWidth={1.5} />
                      ) : (
                        <Copy size={16} strokeWidth={1.5} />
                      )
                    }
                    className="w-full rounded-[var(--radius-pill)] sm:w-auto"
                  >
                    {copiedEmail ? dict.contact.copiedLabel : dict.contact.copyEmailLabel}
                  </Button>
                </div>
              </div>

              {/* Bottom Metadata & Verified Social Controls */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-text-muted)] uppercase">
                    {dict.about.facts.locationLabel}
                  </p>
                  <p className="type-body font-medium text-[var(--color-text-primary)]">
                    {dict.brand.location}
                  </p>
                  <p className="type-body-sm text-[var(--color-text-secondary)]">
                    {dict.brand.availability}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-text-muted)] uppercase">
                    {dict.contact.socialTitle}
                  </p>
                  <ul
                    className="flex flex-wrap items-center gap-2.5"
                    aria-label={dict.contact.socialTitle}
                  >
                    {VERIFIED_SOCIAL_LINKS.map(({ label, href }) => (
                      <li key={label}>
                        <TextLink
                          href={href}
                          external
                          showExternalIcon
                          className="inline-flex min-h-[38px] items-center rounded-[var(--radius-pill)] border border-[var(--color-border-accent)] bg-[var(--color-accent-subtle)] px-4 py-1 text-xs font-semibold text-[var(--color-accent-text)] no-underline transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent-primary)] hover:text-[var(--color-accent-foreground)]"
                        >
                          <span lang="en">{label}</span>
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] tracking-[var(--tracking-eyebrow)] text-[var(--color-text-muted)] uppercase">
                    Privacy
                  </p>
                  <p className="type-caption flex items-start gap-2 text-[var(--color-text-muted)]">
                    <Shield
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                    <span>{dict.contact.direct.privacyNote}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
