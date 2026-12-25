import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '@/app/App';
import { SITE_IDENTITY, STORAGE_KEYS } from '@/constants/site';
import { LocaleProvider } from '@/features/locale/LocaleProvider';
import { syncGa4Consent } from '@/features/privacy/ga4';
import { ProjectsSection } from '@/sections';
import type { ProjectRecord } from '@/types/showcase';

function mockMatchMedia(matchesMap: Record<string, boolean>) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn((query: string) => ({
      matches: Boolean(matchesMap[query]),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('PORT-009 Cross-Feature Functionality & Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
    document.documentElement.removeAttribute('data-motion');
    document.getElementById('pk-ga4-script')?.remove();
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    vi.restoreAllMocks();
  });

  it('detects OS system theme preference on first visit and restores manual theme selection after reload', () => {
    mockMatchMedia({ '(prefers-color-scheme: dark)': true });

    const { unmount } = render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    // Manual switch to light
    fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBe('light');

    // Simulate reload (unmount + fresh mount)
    unmount();
    render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('preserves English default locale cleanly without header Tamil toggle', () => {
    render(<App />);
    expect(document.documentElement.getAttribute('lang')).toBe('en');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Priyadarshini K.');
  });

  it('respects OS prefers-reduced-motion and executes instant BackToTop scroll when motion is reduced', () => {
    mockMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    render(<App />);
    expect(document.documentElement.getAttribute('data-motion')).toBe('reduced');

    Object.defineProperty(window, 'scrollY', { value: 500, writable: true, configurable: true });
    fireEvent.scroll(window);

    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });

  it('enforces publicationApproved === true AND status === published gating on ProjectsSection', () => {
    const gatedFixtures: readonly ProjectRecord[] = [
      {
        id: 'pending-status-proj',
        title: { en: 'Approved But Pending Status' },
        description: { en: 'Must not render because status is pending.' },
        category: 'website-ui-ux',
        status: 'pending',
        publicationApproved: true,
      },
      {
        id: 'published-approved-proj',
        title: { en: 'Published Approved Project' },
        description: { en: 'Visible because both published and approved.' },
        category: 'website-ui-ux',
        status: 'published',
        publicationApproved: true,
      },
    ];

    render(
      <LocaleProvider>
        <ProjectsSection projects={gatedFixtures} />
      </LocaleProvider>,
    );

    expect(screen.queryByText('Approved But Pending Status')).toBeNull();
    expect(screen.getByText('Published Approved Project')).toBeInTheDocument();
  });

  it('opens Robot Connect with Me modal with direct mailto and composer, keeping PII-free analytics unloaded', () => {
    render(<App />);

    // Privacy Preference Centre popup/banner removed per owner request
    expect(screen.queryByRole('button', { name: 'Accept All' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Privacy Preferences' })).toBeNull();

    // Trigger Contact via Header -> Robot "Connect with Me" -> Modal
    fireEvent.click(screen.getByRole('link', { name: 'Contact' }));
    const bubble = screen.getByTestId('robot-speech-bubble');
    fireEvent.click(within(bubble).getByRole('button', { name: /connect with me/i }));
    const emailLink = screen.getByRole('link', { name: /open email app/i });
    expect(emailLink).toHaveAttribute('href', `mailto:${SITE_IDENTITY.publicEmail}`);

    // Verify GA4 withdrawal sets ga-disable flag cleanly and never receives contact PII
    const testWin = window as unknown as Record<string, unknown>;
    syncGa4Consent(false, {
      basePath: '/',
      siteUrl: null,
      ga4MeasurementId: 'G-TEST999999',
      emailJs: { serviceId: null, templateId: null, publicKey: null, isConfigured: false },
    });
    expect(testWin['ga-disable-G-TEST999999']).toBe(true);
    expect(JSON.stringify(testWin.dataLayer ?? [])).not.toContain(SITE_IDENTITY.publicEmail);
  });
});
