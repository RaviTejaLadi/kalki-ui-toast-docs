import { useCallback, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
  Terminal,
  Undo2,
  Zap,
  Accessibility,
  Palette,
} from 'lucide-react';
import { toast } from 'kalki-ui-toast';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type PM = 'npm' | 'pnpm' | 'yarn' | 'bun';

const PM_COMMANDS: Record<PM, string> = {
  npm: 'npm install kalki-ui-toast',
  pnpm: 'pnpm add kalki-ui-toast',
  yarn: 'yarn add kalki-ui-toast',
  bun: 'bun add kalki-ui-toast',
};

const HIGHLIGHTS = [
  { icon: Zap, label: 'One-line setup', detail: 'Zero providers required' },
  { icon: Palette, label: 'Rich colors & invert', detail: 'WCAG-tuned light & dark' },
  { icon: Layers, label: 'Deck stacking', detail: 'Hover to fan out' },
  { icon: Accessibility, label: 'Keyboard & a11y', detail: 'Alt+T · Escape · ariaNotify' },
  { icon: ShieldCheck, label: 'Scoped CSS', detail: 'Never leaks styles' },
  { icon: Sparkles, label: 'Promise & headless', detail: 'Custom JSX ready' },
];

const fakeDeploy = () =>
  new Promise<{ env: string }>((resolve) =>
    setTimeout(() => resolve({ env: 'production' }), 1500)
  );

export function HeroSection() {
  const [pm, setPm] = useState<PM>('npm');
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PM_COMMANDS[pm]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [pm]);

  return (
    <section id="top" className="hero-backdrop relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="site-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left column */}
          <div className="fade-up min-w-0">
            <a
              href="#playground"
              className="group mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3 py-1 text-xs font-medium text-[var(--brand-fg)] transition-colors hover:opacity-90"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>v1.3.0 — Rich colors, deck stacking &amp; history</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <h1 className="display-title gradient-headline">
              Toast notifications built for modern React.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17.5px]">
              Drop <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">&lt;Toaster /&gt;</code> once
              and fire sleek, accessible notifications from anywhere. Zero CSS collisions, smart promise flows, swipe gestures, and full TypeScript support.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#playground"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl bg-[var(--brand)] px-5 text-sm font-semibold text-white shadow-md shadow-[var(--brand)]/25 transition-colors hover:bg-[var(--brand-hover)]"
              >
                Open Live Studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#guides"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Read the Guides
              </a>
            </div>

            {/* Package manager install bar */}
            <div className="mt-7 max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-1 border-b border-border/80 bg-muted/40 px-2.5 py-1.5" role="tablist" aria-label="Package manager">
                {(['npm', 'pnpm', 'yarn', 'bun'] as PM[]).map((manager) => {
                  const active = pm === manager;
                  return (
                    <button
                      key={manager}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPm(manager)}
                      className={cn(
                        'rounded-md px-2.5 py-1 font-mono text-[11.5px] font-medium transition-colors',
                        active
                          ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {manager}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[var(--brand-fg)]" aria-hidden="true" />
                <code className="flex-1 select-all truncate font-mono text-[13px] text-foreground">
                  {PM_COMMANDS[pm]}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy install command"
                  className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-md border border-border bg-muted/50 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <span className="sr-only" role="status">
                  {copied ? 'Copied install command' : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Right column — interactive visual preview deck */}
          <div className="studio-card relative overflow-hidden p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand-fg)]">
                  <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">Try it right now</span>
              </div>
              <Badge tone="emerald">Live Toaster</Badge>
            </div>

            <div className="playground-stage relative space-y-3 rounded-xl border border-border/80 p-4 sm:p-5">
              {/* Interactive mock toast 1 */}
              <div className="float-slow flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] p-3.5 shadow-sm backdrop-blur-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-foreground">Deployment succeeded</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Edge build published in 1.4s.</p>
                </div>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() =>
                    toast.success('Deployment succeeded', {
                      description: 'Edge build published to production in 1.4s.',
                      action: { label: 'Inspect', onClick: () => toast.info('Opening deployment logs…') },
                    })
                  }
                >
                  Fire
                </Button>
              </div>

              {/* Interactive mock toast 2 */}
              <div className="float-delay flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                <Loader2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-foreground">Promise workflow</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Loading → Success icon swap.</p>
                </div>
                <Button
                  size="xs"
                  variant="primary"
                  onClick={() =>
                    toast.promise(fakeDeploy(), {
                      loading: 'Deploying to production…',
                      success: (res) => `Live on ${res.env}!`,
                      error: 'Deploy failed',
                    })
                  }
                >
                  Run
                </Button>
              </div>

              {/* Interactive mock toast 3 */}
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm">
                <Undo2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-foreground">Action &amp; Undo</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">With cancel button &amp; restore flow.</p>
                </div>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() =>
                    toast.warning('Draft archived', {
                      description: 'release-notes.md moved to archive.',
                      action: {
                        label: 'Undo',
                        onClick: () => toast.success('Draft restored'),
                      },
                      cancel: {
                        label: 'Keep',
                        onClick: () => {},
                      },
                    })
                  }
                >
                  Fire
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>Press <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-foreground">Alt</kbd> + <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-foreground">T</kbd> anytime to focus toasts</span>
              <button
                type="button"
                onClick={() => toast.dismiss()}
                className="font-medium text-[var(--brand-fg)] underline-offset-4 hover:underline"
              >
                Dismiss all
              </button>
            </div>
          </div>
        </div>

        {/* Highlight strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
            <div
              key={label}
              className="rounded-xl border border-border/80 bg-card/70 px-3.5 py-3 backdrop-blur-sm"
            >
              <Icon className="mb-2 h-4 w-4 text-[var(--brand-fg)]" aria-hidden="true" />
              <p className="text-[13px] font-semibold text-foreground">{label}</p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
