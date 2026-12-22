import { ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge, Button, Card, Container, Divider, IconButton } from '@/components';
import { useLocale } from '@/features/locale/LocaleProvider';
import { usePrivacy } from '@/features/privacy/PrivacyProvider';
import { getDictionary } from '@/locales';

/**
 * Bilingual Privacy Preference Centre (D-082–D-084).
 * Supports Accept All, Reject Non-Essential, Customise, and Withdraw Consent.
 * Independent of contact form submission.
 */
export function PrivacyPreferenceCentre() {
  const { locale } = useLocale();
  const dict = getDictionary(locale);
  const {
    consent,
    isModalOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectNonEssential,
    saveCustomPreferences,
    withdrawConsent,
  } = usePrivacy();

  const [analyticsDraft, setAnalyticsDraft] = useState(consent.analytics);

  useEffect(() => {
    setAnalyticsDraft(consent.analytics);
  }, [consent.analytics, isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreferences();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closePreferences, isModalOpen]);

  return (
    <>
      {/* Non-intrusive bottom consent banner when visitor has not yet decided */}
      {!consent.decided && !isModalOpen && (
        <aside
          aria-label={dict.privacy.bannerAriaLabel}
          className="fixed inset-x-0 bottom-0 z-40 min-h-[216px] border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 py-4 shadow-[var(--shadow-modal)] backdrop-blur-md sm:min-h-0"
        >
          <Container>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--color-accent-text)]"
                />
                <div className="space-y-1">
                  <p className="type-body-sm font-semibold text-[var(--color-text-primary)]">
                    {dict.privacy.bannerTitle}
                  </p>
                  <p className="type-caption prose-measure text-[var(--color-text-secondary)]">
                    {dict.privacy.bannerDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant="primary" size="sm" onClick={acceptAll}>
                  {dict.privacy.acceptAll}
                </Button>
                <Button variant="secondary" size="sm" onClick={rejectNonEssential}>
                  {dict.privacy.rejectNonEssential}
                </Button>
                <Button variant="ghost" size="sm" onClick={openPreferences}>
                  {dict.privacy.customize}
                </Button>
              </div>
            </div>
          </Container>
        </aside>
      )}

      {/* Accessible Privacy Preferences Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-overlay)] p-4"
          role="presentation"
        >
          <Card
            as="div"
            variant="surface"
            padding="lg"
            className="w-full max-w-lg shadow-[var(--shadow-modal)]"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="privacy-modal-title"
              className="space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2 id="privacy-modal-title" className="type-h3 text-[var(--color-text-primary)]">
                    {dict.privacy.modalTitle}
                  </h2>
                  <p className="type-body-sm text-[var(--color-text-secondary)]">
                    {dict.privacy.modalDescription}
                  </p>
                </div>
                <IconButton
                  aria-label={dict.privacy.closeModal}
                  onClick={closePreferences}
                  icon={<X size={18} strokeWidth={1.5} />}
                />
              </div>

              <Divider />

              {/* Essential Preferences (Always Active) */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="type-body-sm font-semibold text-[var(--color-text-primary)]">
                    {dict.privacy.essentialTitle}
                  </p>
                  <p className="type-caption text-[var(--color-text-secondary)]">
                    {dict.privacy.essentialDescription}
                  </p>
                </div>
                <Badge tone="emerald" className="shrink-0">
                  {dict.privacy.alwaysActive}
                </Badge>
              </div>

              {/* Optional Non-Essential Analytics */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="privacy-analytics-toggle"
                    className="type-body-sm font-semibold text-[var(--color-text-primary)]"
                  >
                    {dict.privacy.analyticsTitle}
                  </label>
                  <p className="type-caption text-[var(--color-text-secondary)]">
                    {dict.privacy.analyticsDescription}
                  </p>
                </div>
                <input
                  id="privacy-analytics-toggle"
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(event) => {
                    setAnalyticsDraft(event.target.checked);
                  }}
                  className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-accent-primary)]"
                />
              </div>

              <Divider />

              <div className="flex flex-wrap items-center justify-between gap-2">
                {consent.decided && consent.analytics && (
                  <Button variant="ghost" size="sm" onClick={withdrawConsent}>
                    {dict.privacy.withdrawConsent}
                  </Button>
                )}
                <div className="ml-auto flex flex-wrap items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={rejectNonEssential}>
                    {dict.privacy.rejectNonEssential}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      saveCustomPreferences(analyticsDraft);
                    }}
                  >
                    {dict.privacy.savePreferences}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
