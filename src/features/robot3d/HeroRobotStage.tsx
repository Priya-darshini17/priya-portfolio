import { Mail, X } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Hero3dErrorBoundary } from '@/features/hero3d/Hero3dErrorBoundary';
import { isSaveDataEnabled, isWebGlSupported } from '@/features/hero3d/capabilities';
import { useMotion } from '@/features/motion/MotionProvider';
import { useTheme } from '@/features/theme/ThemeProvider';
import { cn } from '@/utils/cn';
import { RobotConnectModal } from './RobotConnectModal';

const LazyHeroRobotScene = lazy(() => import('./HeroRobotScene'));

const GREETING_TEXT = 'Hi Guys!';
const CONNECT_DELAY_MS = 7000;

export interface HeroRobotStageProps {
  readonly caption?: string;
  readonly connectFocusSignal?: number;
  readonly className?: string;
}

/**
 * High-craft Interactive SVG Robot Fallback for reduced-motion, saveData,
 * or non-WebGL browsers — preserves the exact click/tap wave & "Hi Guys!" experience.
 */
function InteractiveRobotSvg({ isWaving }: { readonly isWaving: boolean }) {
  return (
    <div
      data-testid="hero-ribbon-container"
      className="relative flex h-full w-full items-center justify-center p-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 340"
        fill="none"
        aria-hidden="true"
        className="h-full max-h-[340px] w-full max-w-[300px]"
      >
        <defs>
          <radialGradient id="pk-robot-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-accent-primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="170" r="130" fill="url(#pk-robot-glow)" />
        <ellipse
          cx="160"
          cy="302"
          rx="58"
          ry="12"
          stroke="var(--color-accent-primary)"
          strokeWidth="2"
          strokeOpacity="0.55"
        />

        <line
          x1="160"
          y1="52"
          x2="160"
          y2="74"
          stroke="var(--color-border-strong)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="160" cy="46" r="8" fill="var(--color-mint-highlight)" />

        <rect
          x="96"
          y="72"
          width="128"
          height="92"
          rx="44"
          fill="var(--color-surface)"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
        />
        <rect x="112" y="90" width="96" height="56" rx="26" fill="#07130F" />
        <rect
          x="132"
          y={isWaving ? 112 : 107}
          width="16"
          height={isWaving ? 12 : 22}
          rx="8"
          fill="var(--color-mint-highlight)"
        />
        <rect
          x="172"
          y={isWaving ? 112 : 107}
          width="16"
          height={isWaving ? 12 : 22}
          rx="8"
          fill="var(--color-mint-highlight)"
        />

        <path
          d="M112 178 C 112 168, 208 168, 208 178 L 198 258 C 194 274, 126 274, 122 258 Z"
          fill="var(--color-surface)"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
        />
        <circle
          cx="160"
          cy="214"
          r="15"
          stroke="var(--color-accent-primary)"
          strokeWidth="2.5"
          fill="var(--color-accent-subtle)"
        />
        <circle cx="160" cy="214" r="6" fill="var(--color-mint-highlight)" />

        <rect
          x="84"
          y="182"
          width="20"
          height="64"
          rx="10"
          fill="var(--color-surface)"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
        />

        <g
          style={{
            transformOrigin: '226px 190px',
            transform: isWaving ? 'rotate(-132deg)' : 'rotate(0deg)',
            transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <rect
            x="216"
            y="182"
            width="20"
            height="64"
            rx="10"
            fill="var(--color-surface)"
            stroke="var(--color-accent-primary)"
            strokeWidth="2"
          />
          <circle cx="226" cy="252" r="10" fill="var(--color-mint-highlight)" />
        </g>
      </svg>
    </div>
  );
}

type BubbleStage = 'hidden' | 'greeting' | 'connect';

/**
 * Interactive 3D Robot Hero Stage & Contact Concierge (PORT-030 Final Polish).
 * - No "Click me · Say Hi" label clutter.
 * - Clicking/tapping the Robot triggers its wave + "Hi Guys!" speech bubble.
 * - 7 seconds after "Hi Guys!" appears, reveals the "Connect with Me" button + "X" dismiss button.
 * - Clicking "Contact" in the navbar scrolls to the Hero and immediately highlights
 *   the Robot with the "Connect with Me" prompt.
 */
export function HeroRobotStage({
  caption,
  connectFocusSignal = 0,
  className,
}: HeroRobotStageProps) {
  const { theme } = useTheme();
  const { isReduced } = useMotion();
  const [failed, setFailed] = useState(false);
  const [bubbleStage, setBubbleStage] = useState<BubbleStage>('hidden');
  const [waveSignal, setWaveSignal] = useState(0);
  const [revealedChars, setRevealedChars] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  );
  const [webglSupported] = useState<boolean>(() => isWebGlSupported());
  const [saveData] = useState<boolean>(() => isSaveDataEnabled());

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const onResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // External trigger from Header "Contact" or Hero "Let's Collaborate":
  // wave the robot and show "Connect with Me" right away!
  useEffect(() => {
    if (connectFocusSignal <= 0) {
      return;
    }
    setWaveSignal((prev) => prev + 1);
    setRevealedChars(GREETING_TEXT.length);
    setBubbleStage('connect');
  }, [connectFocusSignal]);

  // Character reveal for "Hi Guys!" followed by 7-second transition to "Connect with Me"
  useEffect(() => {
    if (bubbleStage !== 'greeting') {
      return;
    }

    let stepTimer: number | undefined;
    if (!isReduced) {
      let count = 1;
      stepTimer = window.setInterval(() => {
        count += 1;
        setRevealedChars(Math.min(count, GREETING_TEXT.length));
        if (count >= GREETING_TEXT.length && stepTimer !== undefined) {
          window.clearInterval(stepTimer);
        }
      }, 55);
    }

    const connectTimer = window.setTimeout(() => {
      setBubbleStage('connect');
    }, CONNECT_DELAY_MS);

    return () => {
      if (stepTimer !== undefined) {
        window.clearInterval(stepTimer);
      }
      window.clearTimeout(connectTimer);
    };
  }, [bubbleStage, isReduced]);

  const handleFallback = useCallback(() => {
    setFailed(true);
  }, []);

  const triggerGreeting = useCallback(() => {
    if (bubbleStage === 'greeting') {
      return; // Prevent overlapping wave animations on rapid clicks
    }
    setWaveSignal((prev) => prev + 1);
    setRevealedChars(isReduced ? GREETING_TEXT.length : 1);
    setBubbleStage('greeting');
  }, [bubbleStage, isReduced]);

  const dismissBubble = useCallback(() => {
    setBubbleStage('hidden');
    setRevealedChars(0);
  }, []);

  const canRender3d = !failed && !isReduced && !saveData && webglSupported;
  const isMobile = viewportWidth < 640;
  const isWaving = bubbleStage !== 'hidden';

  const fallbackNode = <InteractiveRobotSvg isWaving={isWaving} />;

  return (
    <div
      id="robot-concierge"
      className={cn(
        'relative flex min-h-[290px] w-full flex-col items-center justify-center sm:min-h-[420px] lg:min-h-[520px]',
        className,
      )}
    >
      {/* Floating Liquid-Glass Robot Speech Bubble ("Hi Guys!" -> 7s -> "Connect with Me" + "X") */}
      {bubbleStage !== 'hidden' && (
        <div
          role="status"
          aria-live="polite"
          data-testid="robot-speech-bubble"
          className="liquid-glass-strong absolute top-1 right-2 z-20 flex flex-col gap-2.5 rounded-[var(--radius-lg)] px-4 py-3 shadow-[var(--shadow-elevated)] transition-all duration-300 ease-[var(--ease-cinematic)] sm:top-4 sm:right-6 sm:px-5"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-[var(--font-display)] text-base font-semibold tracking-tight text-[var(--color-accent-text)] sm:text-lg">
              {GREETING_TEXT.slice(0, revealedChars)}
            </p>
            <button
              type="button"
              onClick={dismissBubble}
              aria-label="Dismiss robot greeting"
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-accent)] hover:text-[var(--color-text-primary)]"
            >
              <X size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {bubbleStage === 'connect' && (
            <div className="flex items-center gap-2 border-t border-[var(--color-border)] pt-2.5">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(true);
                }}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-accent-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--color-accent-foreground)] shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Connect with Me</span>
              </button>
            </div>
          )}

          {/* Speech pointer tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 border-r border-b border-[var(--color-glass-border)] bg-[var(--color-surface)]"
          />
        </div>
      )}

      {/* Clickable / Tappable / Keyboard-Accessible 3D Robot Stage (zero text pill clutter) */}
      <button
        type="button"
        onClick={triggerGreeting}
        aria-label="Click the 3D robot assistant to wave and say Hi Guys!"
        className="group relative flex h-[280px] w-full cursor-pointer items-center justify-center rounded-[var(--radius-xl)] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus-ring)] sm:h-[400px] lg:h-[480px]"
      >
        {canRender3d ? (
          <Hero3dErrorBoundary fallback={fallbackNode}>
            <Suspense fallback={fallbackNode}>
              <LazyHeroRobotScene
                theme={theme}
                isMobile={isMobile}
                waveSignal={waveSignal}
                onFallback={handleFallback}
              />
            </Suspense>
          </Hero3dErrorBoundary>
        ) : (
          fallbackNode
        )}
      </button>

      {caption && <span className="sr-only">{caption}</span>}

      {/* Glassmorphic Connect With Me Modal (Direct Mailto + In-Portfolio Message Composer) */}
      <RobotConnectModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
      />
    </div>
  );
}
