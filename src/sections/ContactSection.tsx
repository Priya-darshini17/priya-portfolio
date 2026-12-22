import { Check, Copy, Mail, MapPin, Shield } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card, Container, Divider, SectionHeading, TextLink } from '@/components';
import { SITE_IDENTITY } from '@/constants/site';
import { useLocale } from '@/features/locale/LocaleProvider';
import { getDictionary } from '@/locales';

const CONFIRMED_SOCIAL_PLATFORMS = ['LinkedIn', 'GitHub', 'Behance', 'Figma Community'] as const;

/**
 * Direct-email Contact section for initial launch (CR-008).
 * Uses the verified public email address with an accessible mailto: link
 * and zero EmailJS network calls or form-submission dependencies.
 * EmailJS contact form integration is deferred post-launch (PEND-013).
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
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          id="contact-heading"
          index={dict.contact.index}
          eyebrow={dict.contact.eyebrow}
          title={dict.contact.title}
          subtitle={dict.contact.subtitle}
        />

        <Divider className="my-8" />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Panel: Editorial Invitation, Location, Availability & Social Platforms */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="type-body prose-measure text-[var(--color-text-secondary)]">
              {dict.contact.direct.invitation}
            </p>

            <Card variant="surface" padding="md" className="space-y-2">
              <p className="type-caption flex items-center gap-1.5 font-medium text-[var(--color-accent-text)]">
                <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>{dict.about.facts.locationLabel}</span>
              </p>
              <p className="type-body-sm text-[var(--color-text-primary)]">{dict.brand.location}</p>
              <p className="type-caption text-[var(--color-text-secondary)]">
                {dict.brand.availability}
              </p>
            </Card>

            {/* Social Platforms (URLs deferred post-launch — PEND-002 / CR-007) */}
            <Card variant="surface" padding="md" className="space-y-3">
              <p className="type-caption font-medium text-[var(--color-text-secondary)]">
                {dict.contact.socialTitle}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label={dict.contact.socialTitle}>
                {CONFIRMED_SOCIAL_PLATFORMS.map((platform) => (
                  <li key={platform}>
                    <Badge tone="neutral">
                      <span lang="en">{platform}</span>
                    </Badge>
                  </li>
                ))}
              </ul>
              <p className="type-caption text-[var(--color-text-muted)]">
                {dict.contact.socialPendingNote}
              </p>
            </Card>
          </div>

          {/* Right Panel: Direct Email Action Card (CR-008) */}
          <div className="lg:col-span-7">
            <Card variant="surface" padding="lg" className="space-y-6">
              <div className="space-y-2">
                <p className="type-caption flex items-center gap-1.5 font-medium text-[var(--color-accent-text)]">
                  <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.contact.publicEmailLabel}</span>
                </p>
                <h3 className="type-h3 text-[var(--color-text-primary)]">
                  {dict.contact.direct.cardTitle}
                </h3>
                <p className="type-body-sm prose-measure text-[var(--color-text-secondary)]">
                  {dict.contact.direct.cardDescription}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                <TextLink
                  href={mailtoHref}
                  className="type-body-lg break-all font-medium text-[var(--color-text-primary)]"
                >
                  {SITE_IDENTITY.publicEmail}
                </TextLink>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={mailtoHref}
                  aria-label={dict.contact.direct.actionAriaLabel}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-accent-primary)] px-6 py-3 text-base font-medium text-[var(--color-accent-foreground)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-accent-hover)] active:bg-[var(--color-accent-active)] sm:w-auto"
                >
                  <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span>{dict.contact.direct.actionLabel}</span>
                </a>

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
                  className="w-full sm:w-auto"
                >
                  {copiedEmail ? dict.contact.copiedLabel : dict.contact.copyEmailLabel}
                </Button>
              </div>

              <Divider />

              <p className="type-caption flex items-start gap-2 text-[var(--color-text-muted)]">
                <Shield
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span>{dict.contact.direct.privacyNote}</span>
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
