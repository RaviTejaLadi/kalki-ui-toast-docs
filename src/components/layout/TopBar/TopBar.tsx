import { Github, Menu } from 'lucide-react';
import Logo from './Logo';
import { ThemeToggle } from './ThemeToggle';

const GITHUB_URL = 'https://github.com/RaviTejaLadi/kalki-ui-toast';

const menu = [
  { title: 'Get started', url: '#docs' },
  { title: 'Examples', url: '#examples' },
  { title: 'Customize', url: '#customize' },
  { title: 'API', url: '#api' },
];

const TopBar = () => {
  return (
    <header className="docs-header sticky top-0 z-50 border-b border-border">
      <div className="docs-width flex h-14 items-center gap-6 lg:gap-10">
        <a href="/" className="shrink-0 rounded-md" aria-label="Kalki UI Toast home">
          <Logo />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {menu.map(({ title, url }) => (
            <a key={url} href={url} className="docs-nav-link">
              {title}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <a
            className="docs-icon"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kalki UI Toast on GitHub"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <details className="relative md:hidden">
            <summary
              className="docs-icon cursor-pointer list-none [&::-webkit-details-marker]:hidden"
              aria-label="Main menu"
            >
              <Menu size={20} aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full mt-2 grid w-40 rounded-xl border border-border bg-card p-2 shadow-sm"
            >
              {menu.map(({ title, url }) => (
                <a
                  key={url}
                  href={url}
                  className="docs-nav-link"
                  onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
                >
                  {title}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
