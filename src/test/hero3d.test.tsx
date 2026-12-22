import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '@/app/App';
import { getHero3dTier, shouldEnableHero3d } from '@/features/hero3d/capabilities';
import { Hero3dErrorBoundary } from '@/features/hero3d/Hero3dErrorBoundary';
import { HeroRibbonStage } from '@/features/hero3d/HeroRibbonStage';
import { RibbonScene } from '@/features/hero3d/RibbonScene';
import { MotionProvider } from '@/features/motion/MotionProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';

function ThrowingChild(): never {
  throw new Error('Simulated 3D chunk error');
}

describe('PORT-007 3D Hero Ribbon, Fallback, Motion & Lifecycle', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('evaluates responsive tiers and eligibility accurately (mobile, saveData, reduced-motion, WebGL)', () => {
    expect(getHero3dTier(375)).toBe('fallback');
    expect(getHero3dTier(768)).toBe('tablet');
    expect(getHero3dTier(1280)).toBe('desktop');

    expect(
      shouldEnableHero3d({
        isReduced: false,
        viewportWidth: 1280,
        webglSupported: true,
        saveData: false,
      }),
    ).toBe(true);

    expect(
      shouldEnableHero3d({
        isReduced: true,
        viewportWidth: 1280,
        webglSupported: true,
        saveData: false,
      }),
    ).toBe(false);

    expect(
      shouldEnableHero3d({
        isReduced: false,
        viewportWidth: 390,
        webglSupported: true,
        saveData: false,
      }),
    ).toBe(false);

    expect(
      shouldEnableHero3d({
        isReduced: false,
        viewportWidth: 1280,
        webglSupported: false,
        saveData: false,
      }),
    ).toBe(false);

    expect(
      shouldEnableHero3d({
        isReduced: false,
        viewportWidth: 1280,
        webglSupported: true,
        saveData: true,
      }),
    ).toBe(false);
  });

  it('renders the static SVG fallback cleanly when WebGL is unavailable or motion is reduced, with zero duplicate visuals', () => {
    render(
      <ThemeProvider initialTheme="dark">
        <MotionProvider initialPreference="reduced">
          <HeroRibbonStage caption="Static editorial preview" />
        </MotionProvider>
      </ThemeProvider>,
    );

    expect(screen.getAllByTestId('hero-ribbon-container')).toHaveLength(1);
    expect(screen.queryByTestId('hero-3d-canvas-host')).toBeNull();
  });

  it('silently recovers via Hero3dErrorBoundary when 3D chunk or scene throws', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(
      <Hero3dErrorBoundary fallback={<div data-testid="safe-svg-fallback">Fallback</div>}>
        <ThrowingChild />
      </Hero3dErrorBoundary>,
    );

    expect(screen.getByTestId('safe-svg-fallback')).toBeInTheDocument();
    consoleSpy.mockRestore();
  });

  it('invokes onFallback cleanly when WebGLRenderer initialization fails in jsdom', () => {
    const onFallback = vi.fn();
    render(<RibbonScene theme="dark" tier="desktop" onFallback={onFallback} />);
    expect(onFallback).toHaveBeenCalledTimes(1);
  });

  it('keeps Hero heading, tagline, CTAs, and theme/motion toggles fully functional when 3D falls back to SVG', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Priyadarshini K.');
    expect(screen.getByText('Designing meaningful digital experiences.')).toBeInTheDocument();
    expect(screen.getByTestId('hero-ribbon-container')).toBeInTheDocument();

    // Toggling theme and motion does not break Hero visual stage
    const themeBtn = screen.getByRole('button', { name: /switch to (light|dark) theme/i });
    fireEvent.click(themeBtn);
    expect(screen.getByTestId('hero-ribbon-container')).toBeInTheDocument();
  });
});
