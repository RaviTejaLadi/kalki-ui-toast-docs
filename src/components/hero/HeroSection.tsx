import { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Loader2,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  Undo2,
  Zap,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Code,
  CopyButton,
  Kbd,
  LinkButton,
  SegmentedControl,
  ThemeIcon,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';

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

  return (
    <section id="top" className="hero-backdrop relative pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="site-container relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="fade-up min-w-0">
            <a href="#playground" className="mb-5 inline-flex no-underline">
              <Badge variant="primary" size="md" pill className="gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                v1.3.0 — Rich colors, deck stacking &amp; history
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Badge>
            </a>

            <h1 className="display-title gradient-headline">
              Toast notifications built for modern React.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              Drop <Code variant="primary">&lt;Toaster /&gt;</Code> once and fire sleek, accessible
              notifications from anywhere. Zero CSS collisions, smart promise flows, swipe gestures,
              and full TypeScript support.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LinkButton to="#playground" variant="primary" size="md" raised>
                <LinkButton.Text>Open Live Studio</LinkButton.Text>
                <LinkButton.Icon>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton.Icon>
              </LinkButton>
              <LinkButton to="#guides" variant="outline" size="md">
                <LinkButton.Text>Read the Guides</LinkButton.Text>
              </LinkButton>
            </div>

            <Card className="mt-7 max-w-md overflow-hidden p-0">
              <div className="border-b border-border/80 bg-muted/40 p-2">
                <SegmentedControl
                  size="sm"
                  fullWidth
                  value={pm}
                  onChange={(value) => setPm(value as PM)}
                  data={[
                    { value: 'npm', label: 'npm' },
                    { value: 'pnpm', label: 'pnpm' },
                    { value: 'yarn', label: 'yarn' },
                    { value: 'bun', label: 'bun' },
                  ]}
                  aria-label="Package manager"
                />
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[var(--brand-fg)]" aria-hidden="true" />
                <code className="flex-1 select-all truncate font-mono text-[13px] text-foreground">
                  {PM_COMMANDS[pm]}
                </code>
                <CopyButton value={PM_COMMANDS[pm]}>
                  {({ copied, copy }) => (
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={copy}
                      aria-label="Copy install command"
                    >
                      <Button.Icon>
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </Button.Icon>
                    </Button>
                  )}
                </CopyButton>
              </div>
            </Card>
          </div>

          <Card className="relative overflow-hidden p-0 shadow-sm">
            <Card.Header className="flex flex-row items-center justify-between gap-2 border-b border-border/70 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ThemeIcon variant="light" color="primary" size="sm" radius="md">
                  <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                </ThemeIcon>
                <Card.Title className="text-sm font-semibold">Try it right now</Card.Title>
              </div>
              <Badge variant="success" size="sm" pill>
                Live Toaster
              </Badge>
            </Card.Header>

            <Card.Content className="space-y-3 p-5">
              <div className="playground-stage space-y-3 rounded-xl border border-border/80 p-4">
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
                        action: { label: 'Undo', onClick: () => toast.success('Draft restored') },
                        cancel: { label: 'Keep', onClick: () => {} },
                      })
                    }
                  >
                    Fire
                  </Button>
                </div>
              </div>
            </Card.Content>

            <Card.Footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-5 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                Press <Kbd size="xs">Alt</Kbd> + <Kbd size="xs">T</Kbd> anytime to focus toasts
              </span>
              <Button variant="link" size="xs" onClick={() => toast.dismiss()}>
                Dismiss all
              </Button>
            </Card.Footer>
          </Card>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
            <Card key={label} className="p-3.5">
              <ThemeIcon variant="light" color="primary" size="sm" radius="md" className="mb-2.5">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </ThemeIcon>
              <p className="text-[13px] font-semibold text-foreground">{label}</p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
