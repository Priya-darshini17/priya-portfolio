import { Pause, Play } from 'lucide-react';
import { useMotion } from '@/features/motion/MotionProvider';
import { IconButton } from './IconButton';

export interface MotionToggleProps {
  readonly reduceLabel?: string;
  readonly enableLabel?: string;
  readonly className?: string;
}

/**
 * Accessible visitor motion preference control wired to MotionProvider (D-051, D-052).
 */
export function MotionToggle({
  reduceLabel = 'Reduce motion',
  enableLabel = 'Enable animations',
  className,
}: MotionToggleProps) {
  const { isReduced, toggleReducedMotion } = useMotion();

  return (
    <IconButton
      aria-label={isReduced ? enableLabel : reduceLabel}
      aria-pressed={isReduced}
      onClick={toggleReducedMotion}
      icon={
        isReduced ? <Play size={16} strokeWidth={1.5} /> : <Pause size={16} strokeWidth={1.5} />
      }
      className={className}
    />
  );
}
