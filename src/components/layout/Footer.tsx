import { ExternalLink, Github, Package } from 'lucide-react';
import { Divider, Link, LinkButton } from 'kalki-ui';
import { Logo } from './Logo';

const GITHUB_URL = 'https://github.com/RaviTejaLadi/kalki-ui-toast';
const NPM_URL = 'https://www.npmjs.com/package/kalki-ui-toast';
const KALKI_UI_URL = 'https://kalki-ui.vercel.app/';
const AUTHOR_URL = 'https://ravitejaladi.vercel.app/';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="site-container py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link to="#top" aria-label="Kalki UI Toast home" className="inline-flex no-underline">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Accessible, scoped toast notifications for React 18 &amp; 19. Built with{' '}
              <Link to={KALKI_UI_URL} target="_blank" size="sm" variant="default">
                kalki-ui
              </Link>{' '}
              v3.3.0.
            </p>
            <div className="flex items-center gap-2">
              <LinkButton to={GITHUB_URL} target="_blank" variant="outline" size="xs">
                <LinkButton.Icon>
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </LinkButton.Icon>
                <LinkButton.Text>GitHub</LinkButton.Text>
              </LinkButton>
              <LinkButton to={NPM_URL} target="_blank" variant="outline" size="xs">
                <LinkButton.Icon>
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                </LinkButton.Icon>
                <LinkButton.Text>npm</LinkButton.Text>
              </LinkButton>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Explore</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="#playground" size="sm" variant="subtle">Interactive Studio</Link></li>
              <li><Link to="#examples" size="sm" variant="subtle">Examples Gallery</Link></li>
              <li><Link to="#guides" size="sm" variant="subtle">Guides &amp; Recipes</Link></li>
              <li><Link to="#api" size="sm" variant="subtle">API Reference</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Ecosystem</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to={KALKI_UI_URL} target="_blank" size="sm" variant="subtle" className="inline-flex items-center gap-1">
                  kalki-ui components <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to={NPM_URL} target="_blank" size="sm" variant="subtle" className="inline-flex items-center gap-1">
                  kalki-ui-toast on npm <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">Resources</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to={`${GITHUB_URL}/blob/main/CHANGELOG.md`} target="_blank" size="sm" variant="subtle" className="inline-flex items-center gap-1">
                  Changelog <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to={`${GITHUB_URL}/issues`} target="_blank" size="sm" variant="subtle" className="inline-flex items-center gap-1">
                  Report an issue <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" size="sm" variant="subtle" className="inline-flex items-center gap-1">
                  MIT License <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Divider className="my-8" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kalki UI Toast. Released under the MIT License.</p>
          <p>
            Crafted by{' '}
            <Link to={AUTHOR_URL} target="_blank" size="sm" variant="default">
              Ravi Teja Ladi
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
