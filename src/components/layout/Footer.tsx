import { Github, Package, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';

const GITHUB_URL = 'https://github.com/RaviTejaLadi/kalki-ui-toast';
const NPM_URL = 'https://www.npmjs.com/package/kalki-ui-toast';
const AUTHOR_URL = 'https://ravitejaladi.vercel.app/';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="site-container py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <a href="#top" aria-label="Kalki UI Toast home" className="inline-flex">
              <Logo />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Accessible, scoped toast notifications for React 18 &amp; 19. Built for speed, clarity, and effortless developer experience.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={NPM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                npm
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Explore</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#playground" className="transition-colors hover:text-foreground">Interactive Studio</a></li>
              <li><a href="#examples" className="transition-colors hover:text-foreground">Examples Gallery</a></li>
              <li><a href="#guides" className="transition-colors hover:text-foreground">Guides &amp; Recipes</a></li>
              <li><a href="#api" className="transition-colors hover:text-foreground">API Reference</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Guides</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#guides" className="transition-colors hover:text-foreground">Quick Start</a></li>
              <li><a href="#guides" className="transition-colors hover:text-foreground">Promises &amp; Updates</a></li>
              <li><a href="#guides" className="transition-colors hover:text-foreground">Custom Headless UI</a></li>
              <li><a href="#guides" className="transition-colors hover:text-foreground">Theming &amp; a11y</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Resources</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href={`${GITHUB_URL}/blob/main/CHANGELOG.md`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                  Changelog <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`${GITHUB_URL}/issues`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                  Report an issue <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                  MIT License <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kalki UI Toast. Released under the MIT License.</p>
          <p>
            Crafted by{' '}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-4 transition-colors hover:text-[var(--brand-fg)] hover:underline"
            >
              Ravi Teja Ladi
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
