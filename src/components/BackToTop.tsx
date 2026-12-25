import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocale } from '@/features/locale/LocaleProvider';
import { useMotion } from '@/features/motion/MotionProvider';
import { getDictionary } from '@/locales';
import { IconButton } from './IconButton';

/**
 * Accessible Back-to-Top control (D-039).
 * - Appears after scrolling past 320px.
 * - Respects MotionProvider (instant scroll under reduced motion).
 */
export function BackToTop() {
  const { locale } = useLocale();
  const { isReduced } = useMotion();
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
    <div className="fixed right-4 bottom-6 z-30 sm:right-6">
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
