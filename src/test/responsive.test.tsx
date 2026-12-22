import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '@/app/App';
import { getHero3dTier } from '@/features/hero3d/capabilities';

describe('PORT-008 Responsive Behaviour, BackToTop & Semantic Accessibility Audit', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('lang', 'en');
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    vi.restoreAllMocks();
  });

  it('maps all 17 target viewports (320px–1920px) to the exact approved responsive tiers', () => {
    const mobileWidths = [320, 360, 375, 390, 414, 430];
    const tabletWidths = [640, 768, 820];
    const laptopDesktopWidths = [900, 1024, 1194, 1280, 1366, 1440, 1600, 1920];

    for (const w of mobileWidths) {
      expect(getHero3dTier(w)).toBe('fallback');
    }
    for (const w of tabletWidths) {
      expect(getHero3dTier(w)).toBe('tablet');
    }
    for (const w of laptopDesktopWidths) {
      expect(getHero3dTier(w)).toBe('desktop');
    }
  });

  it('closes the mobile navigation drawer when a live section anchor is selected', () => {
    render(<App />);

    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    fireEvent.click(menuBtn);
    const panel = document.getElementById('mobile-nav-panel');
    expect(panel).toBeInTheDocument();

    const skillsLink = within(panel as HTMLElement).getByRole('link', { name: 'Skills' });
    fireEvent.click(skillsLink);
    expect(document.getElementById('mobile-nav-panel')).not.toBeInTheDocument();
  });

  it('reveals BackToTop after scrolling past 320px, supports Tamil label, and honors MotionProvider', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    render(<App />);

    expect(screen.queryByRole('button', { name: /back to top/i })).toBeNull();

    Object.defineProperty(window, 'scrollY', { value: 480, writable: true, configurable: true });
    fireEvent.scroll(window);

    const backBtn = screen.getByRole('button', { name: 'Back to top' });
    fireEvent.click(backBtn);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    // Switch to Tamil and verify localized accessible label
    fireEvent.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(screen.getByRole('button', { name: 'மேலே செல்லவும்' })).toBeInTheDocument();
  });

  it('enforces single H1, proper landmark regions, and unique section IDs across the complete page', () => {
    render(<App />);

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);

    const sections = document.querySelectorAll('main section[id]');
    expect(sections.length).toBe(9);

    const ids = Array.from(sections).map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const section of sections) {
      expect(section.getAttribute('aria-labelledby')).toBeTruthy();
    }
  });
});
