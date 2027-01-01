import { useEffect, useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '@/components/context/ThemeContext';
import { cn } from '@/lib/utils';

const GITHUB_URL = 'https://github.com/RaviTejaLadi/kalki-ui-toast';
const NPM_URL = 'https://www.npmjs.com/package/kalki-ui-toast';

const NAV_ITEMS = [
  { label: 'Playground', href: '#playground' },
  { label: 'Examples', href: '#examples' },
  { label: 'Guides', href: '#guides' },
  { label: 'API', href: '#api' },
];

export function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const scrollMarker = 180;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= scrollMarker) {
          current = item.href;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].href;
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header
      className={cn(
        'glass-header sticky top-0 z-50 border-b transition-colors duration-200',
        scrolled ? 'border-border/80' : 'border-transparent'
      )}
    >
      <div className="site-container flex h-16 items-center gap-4">
        <a href="#top" className="shrink-0 rounded-lg" aria-label="Kalki UI Toast home">
          <Logo />
        </a>

        <a
          href={NPM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-[var(--brand-border)] hover:text-foreground sm:inline-flex"
        >
          v1.3.0
        </a>

        <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ label, href }) => {
            const active = activeId === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors',
                  active
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-fg)]'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex min-h-[2.25rem] min-w-[2.25rem] items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground"
          >
            {isDark ? <Sun className="h-[17px] w-[17px]" aria-hidden="true" /> : <Moon className="h-[17px] w-[17px]" aria-hidden="true" />}
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kalki UI Toast on GitHub"
            className="inline-flex min-h-[2.25rem] min-w-[2.25rem] items-center justify-center gap-2 rounded-lg border border-border bg-card px-2.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Github className="h-[16px] w-[16px]" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[2.25rem] min-w-[2.25rem] items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-border bg-card/95 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <div className="site-container grid gap-1 px-0">
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  activeId === href
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-fg)]'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
