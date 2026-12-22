import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/features/theme/ThemeProvider';
import { IconButton } from './IconButton';

export interface ThemeToggleProps {
  readonly switchToLightLabel?: string;
  readonly switchToDarkLabel?: string;
  readonly className?: string;
}

/**
 * Accessible dark/light theme switcher wired to ThemeProvider (D-011–D-015).
 */
export function ThemeToggle({
  switchToLightLabel = 'Switch to light theme',
  switchToDarkLabel = 'Switch to dark theme',
  className,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <IconButton
      aria-label={isDark ? switchToLightLabel : switchToDarkLabel}
      aria-pressed={isDark}
      onClick={toggleTheme}
      icon={isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
      className={className}
    />
  );
}
