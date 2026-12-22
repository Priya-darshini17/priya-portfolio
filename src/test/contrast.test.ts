import { describe, expect, it } from 'vitest';

/**
 * WCAG 2.x relative luminance & contrast ratio calculator.
 * Verifies approved PORT-001/PORT-003 semantic colour pairings programmatically.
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
  describe('Dark Theme — Obsidian Atelier (#090B0E / #11151B / #171C24)', () => {
    it('meets >= 4.5:1 for primary, secondary, muted, and emerald text on canvas and surfaces', () => {
      expect(contrastRatio('#F3F5F7', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F3F5F7', '#11151B')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F3F5F7', '#171C24')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#B4BCC8', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#B4BCC8', '#11151B')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#939DA9', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#939DA9', '#11151B')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#34D399', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#34D399', '#11151B')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for primary emerald CTA button (#10B981 with #06130D foreground)', () => {
      expect(contrastRatio('#06130D', '#10B981')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#06130D', '#34D399')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for status text tokens and >= 3.0:1 for focus ring on dark canvas', () => {
      expect(contrastRatio('#34D399', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#FBBF24', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#F87171', '#090B0E')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#34D399', '#11151B')).toBeGreaterThanOrEqual(3.0);
    });
  });

  describe('Light Theme — Alabaster Editorial (#F8F9F7 / #FFFFFF / #F1F3EF)', () => {
    it('meets >= 4.5:1 for primary, secondary, muted, and botanical emerald text on canvas and surface', () => {
      expect(contrastRatio('#111418', '#F8F9F7')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#111418', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#434B56', '#F8F9F7')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#434B56', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#59626E', '#F8F9F7')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#59626E', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#047857', '#F8F9F7')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#047857', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for botanical emerald CTA button (#047857 with #FFFFFF foreground)', () => {
      expect(contrastRatio('#FFFFFF', '#047857')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#FFFFFF', '#065F46')).toBeGreaterThanOrEqual(4.5);
    });

    it('meets >= 4.5:1 for status text tokens and >= 3.0:1 for focus ring on light surfaces', () => {
      expect(contrastRatio('#047857', '#ECFDF5')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#92400E', '#FFFBEB')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#B91C1C', '#FEF2F2')).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio('#047857', '#F8F9F7')).toBeGreaterThanOrEqual(3.0);
    });
  });
});
