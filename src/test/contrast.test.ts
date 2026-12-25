import { describe, expect, it } from 'vitest';

/**
 * WCAG 2.x relative luminance & contrast ratio calculator.
 * Verifies the approved PORT-030 Deep Forest Black (#07130F) & Warm Ivory (#F7F8F2)
 * semantic colour pairings programmatically.
 */
function hexToRgb(hex: string): readonly [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b] as const;
}

function linearize(channel: number): number {
  return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

describe('Design System WCAG 2.2 AA Contrast Verification', () => {
  describe('Dark Theme — Deep Forest Black & Emerald (#07130F / #0B1D17 / #102820)', () => {
    it('meets >= 4.5:1 for primary, secondary, muted, and mint text on forest canvas and surfaces', () => {
      expect(contrastRatio('#F2F8F4', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F2F8F4', '#0B1D17')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F2F8F4', '#102820')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#A9BDB2', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#A9BDB2', '#102820')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#93ABA0', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#93ABA0', '#102820')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#8AF0C5', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#8AF0C5', '#102820')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for primary emerald CTA button (#00C98D / #8AF0C5 with #07130F foreground)', () => {
      expect(contrastRatio('#07130F', '#00C98D')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#07130F', '#8AF0C5')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for status text tokens and >= 3.0:1 for focus ring on dark canvas', () => {
      expect(contrastRatio('#8AF0C5', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#FCD34D', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#FCA5A5', '#07130F')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#8AF0C5', '#102820')).toBeGreaterThanOrEqual(3.0);
    });
  });

  describe('Light Theme — Warm Ivory & Deep Forest (#F7F8F2 / #EDF3EC / #FFFFFF)', () => {
    it('meets >= 4.5:1 for primary, secondary, muted, and forest accent text on ivory and surface', () => {
      expect(contrastRatio('#14251D', '#F7F8F2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#14251D', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#43574D', '#F7F8F2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#43574D', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#51665B', '#F7F8F2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#51665B', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#075B43', '#F7F8F2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#075B43', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for deep forest CTA button (#075B43 with #F7F8F2 foreground)', () => {
      expect(contrastRatio('#F7F8F2', '#075B43')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F7F8F2', '#054734')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for status text tokens and >= 3.0:1 for focus ring on light surfaces', () => {
      expect(contrastRatio('#075B43', '#D5F4E6')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#854D0E', '#FEF9C3')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#B91C1C', '#FEE2E2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#075B43', '#F7F8F2')).toBeGreaterThanOrEqual(3.0);
    });
  });
});
