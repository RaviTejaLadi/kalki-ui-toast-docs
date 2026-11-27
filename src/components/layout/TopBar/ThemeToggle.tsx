import React from 'react';
import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/components/context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="docs-icon"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-foreground" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-foreground" />
      )}
    </button>
  );
};
