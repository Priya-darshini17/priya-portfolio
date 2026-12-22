import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocale } from '@/features/locale/LocaleProvider';
import { useMotion } from '@/features/motion/MotionProvider';
import { usePrivacy } from '@/features/privacy/PrivacyProvider';
import { getDictionary } from '@/locales';
import { cn } from '@/utils/cn';
import { IconButton } from './IconButton';

/**
 * Accessible Back-to-Top control (D-039).
 * - Appears after scrolling past 320px.
 * - Respects MotionProvider (instant scroll under reduced motion).
 * - Automatically lifts above the consent banner so floating controls never overlap.
 */
export function BackToTop() {
  const { locale } = useLocale();
  const { isReduced } = useMotion();
  const { consent } = usePrivacy();
  const dict = getDictionary(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed right-4 z-30 sm:right-6',
        consent.decided ? 'bottom-6' : 'bottom-40 sm:bottom-28',
      )}
    >
      <IconButton
        aria-label={dict.controls.backToTop}
        variant="subtle"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: isReduced ? 'auto' : 'smooth',
          });
        }}
        icon={<ArrowUp size={18} strokeWidth={1.5} />}
        className="shadow-[var(--shadow-elevated)]"
      />
    </div>
  );
}
