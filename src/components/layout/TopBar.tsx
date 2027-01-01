import { useEffect, useState } from 'react';
import { Github, Moon, Sun } from 'lucide-react';
import { ActionIcon, Badge, Burger, Link, LinkButton } from 'kalki-ui';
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
        if (el.getBoundingClientRect().top <= scrollMarker) {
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
        <Link to="#top" className="shrink-0 no-underline" aria-label="Kalki UI Toast home">
          <Logo />
        </Link>

        <Link
          to={NPM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden no-underline sm:inline-flex"
        >
          <Badge variant="outline" size="sm" pill className="font-mono">
            v1.3.0
          </Badge>
        </Link>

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

        <div className="ml-auto flex items-center gap-2">
          <ActionIcon
            variant="subtle"
            size="md"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
          >
            {isDark ? <Sun className="h-[17px] w-[17px]" aria-hidden="true" /> : <Moon className="h-[17px] w-[17px]" aria-hidden="true" />}
          </ActionIcon>

          <LinkButton
            to={GITHUB_URL}
            target="_blank"
            variant="outline"
            size="sm"
            aria-label="Kalki UI Toast on GitHub"
          >
            <LinkButton.Icon>
              <Github className="h-4 w-4" aria-hidden="true" />
            </LinkButton.Icon>
            <LinkButton.Text className="hidden sm:inline">GitHub</LinkButton.Text>
          </LinkButton>

          <div className="md:hidden">
            <Burger
              opened={menuOpen}
              size="sm"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="mobile-nav-drawer"
            />
          </div>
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
