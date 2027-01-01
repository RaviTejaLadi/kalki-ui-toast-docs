import { useMemo } from 'react';
import {
  Bell,
  Clock,
  Layers,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Code,
  Empty,
  SectionHeader,
  SegmentedControl,
  Slider,
  Switch,
} from 'kalki-ui';
import {
  toast,
  useToast,
  type ToastDir,
  type ToastPosition,
  type ToastSwipeDirection,
  type ToastTheme,
  type ToastVariant,
} from 'kalki-ui-toast';
import { useToastConfigStore } from '@/store/useToastConfigStore';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cn } from '@/lib/utils';

const POSITIONS: { value: ToastPosition; label: string; short: string; posClass: string }[] = [
  { value: 'top-left', label: 'Top left', short: 'TL', posClass: 'top-2.5 left-2.5' },
  { value: 'top-center', label: 'Top center', short: 'TC', posClass: 'top-2.5 left-1/2 -translate-x-1/2' },
  { value: 'top-right', label: 'Top right', short: 'TR', posClass: 'top-2.5 right-2.5' },
  { value: 'bottom-left', label: 'Bottom left', short: 'BL', posClass: 'bottom-2.5 left-2.5' },
  { value: 'bottom-center', label: 'Bottom center', short: 'BC', posClass: 'bottom-2.5 left-1/2 -translate-x-1/2' },
  { value: 'bottom-right', label: 'Bottom right', short: 'BR', posClass: 'bottom-2.5 right-2.5' },
];

const VARIANT_DOTS: Record<ToastVariant, string> = {
  default: 'bg-zinc-400',
  primary: 'bg-blue-500',
  secondary: 'bg-slate-500',
  success: 'bg-emerald-500',
  info: 'bg-sky-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  help: 'bg-violet-500',
  light: 'bg-zinc-200 border border-zinc-400',
  dark: 'bg-zinc-900 border border-zinc-600',
};

export function LiveStudio() {
  const cfg = useToastConfigStore();
  const { toasts, history, clearHistory } = useToast();

  const generatedSnippet = useMemo(() => {
    const props: string[] = [];
    if (cfg.position !== 'bottom-right') props.push(`position="${cfg.position}"`);
    if (cfg.themeOverride !== 'sync' && cfg.themeOverride !== 'system') {
      props.push(`theme="${cfg.themeOverride}"`);
    }
    if (!cfg.expand) props.push('expand={false}');
    if (cfg.richColors) props.push('richColors');
    if (cfg.invert) props.push('invert');
    if (cfg.showProgress) props.push('showProgress');
    if (!cfg.showClose) props.push('showClose={false}');
    if (!cfg.showIcon) props.push('showIcon={false}');
    if (!cfg.pauseOnHover) props.push('pauseOnHover={false}');
    if (!cfg.pauseOnFocusLoss) props.push('pauseOnFocusLoss={false}');
    if (!cfg.dismissible) props.push('dismissible={false}');
    if (!cfg.rounded) props.push('rounded={false}');
    if (cfg.dedupe) props.push('dedupe');
    if (cfg.swipeDirection !== 'both') props.push(`swipeDirection="${cfg.swipeDirection}"`);
    if (cfg.dir !== 'ltr' && cfg.dir !== 'auto') props.push(`dir="${cfg.dir}"`);
    if (cfg.duration !== 5000) props.push(`duration={${cfg.duration}}`);
    if (cfg.visibleToasts !== 5) props.push(`visibleToasts={${cfg.visibleToasts}}`);
    if (cfg.offset !== 16) props.push(`offset={${cfg.offset}}`);
    if (cfg.gap !== 14) props.push(`gap={${cfg.gap}}`);

    const formatted =
      props.length === 0
        ? '      <Toaster />'
        : `      <Toaster\n${props.map((p) => `        ${p}`).join('\n')}\n      />`;

    return `import { Toaster, toast } from "kalki-ui-toast";

export function App() {
  return (
    <>
      <YourApp />
${formatted}
    </>
  );
}`;
  }, [cfg]);

  const fireBurst = () => {
    const seq: Array<[ToastVariant, string, string]> = [
      ['success', 'File uploaded', 'design-system-v2.fig synced.'],
      ['info', 'New comment', 'Alex replied on PR #142.'],
      ['warning', 'Rate limit near', '84% of hourly quota used.'],
      ['danger', 'Webhook retry', 'Endpoint timed out — retrying in 5s.'],
    ];
    seq.forEach(([variant, title, description], i) => {
      setTimeout(() => {
        toast(title, { variant, description });
      }, i * 160);
    });
  };

  return (
    <section id="playground" className="band-subtle scroll-mt-20 py-16 sm:py-20">
      <div className="site-container relative">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader variant="transparent" size="lg" className="max-w-2xl p-0">
            <SectionHeader.Title className="section-title">
              Configure &lt;Toaster /&gt; live
            </SectionHeader.Title>
            <SectionHeader.SubTitle className="mt-2 text-base text-muted-foreground">
              Every kalki-ui control updates the real toaster mounted on this page and rewrites the snippet instantly.
            </SectionHeader.SubTitle>
          </SectionHeader>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" pill>{toasts.length} active</Badge>
            <Button variant="ghost" size="xs" onClick={() => cfg.resetConfig()}>
              <Button.Icon>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </Button.Icon>
              <Button.Text>Reset defaults</Button.Text>
            </Button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Card className="space-y-6 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[var(--brand-fg)]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-foreground">Viewport &amp; Behavior</h3>
              </div>
              <Button variant="outline" size="xs" onClick={() => toast.dismiss()}>
                Clear active
              </Button>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Position — <Code variant="primary">{cfg.position}</Code>
              </p>
              <div className="playground-stage relative h-36 overflow-hidden rounded-xl border border-border">
                {POSITIONS.map(({ value, label, short, posClass }) => {
                  const active = cfg.position === value;
                  return (
                    <Button
                      key={value}
                      size="xs"
                      variant={active ? 'primary' : 'outline'}
                      aria-label={label}
                      aria-pressed={active}
                      className={cn('absolute min-w-[2.7rem] font-mono', posClass)}
                      onClick={() => {
                        cfg.setConfig('position', value);
                        toast.success(`Moved to ${value}`, {
                          description: 'Click any trigger below to stack here.',
                        });
                      }}
                    >
                      {short}
                    </Button>
                  );
                })}
                <div className="pointer-events-none flex h-full items-center justify-center">
                  <span className="rounded-lg border border-dashed border-border bg-card/75 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-sm">
                    Viewport
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">Duration</p>
                <SegmentedControl
                  size="xs"
                  fullWidth
                  value={String(cfg.duration)}
                  onChange={(v) => cfg.setConfig('duration', v === 'false' ? false : Number(v))}
                  data={[
                    { value: '2000', label: '2s' },
                    { value: '4500', label: '4.5s' },
                    { value: '8000', label: '8s' },
                    { value: 'false', label: 'Sticky' },
                  ]}
                  aria-label="Toast duration"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">Theme</p>
                <SegmentedControl
                  size="xs"
                  fullWidth
                  value={cfg.themeOverride}
                  onChange={(v) => cfg.setConfig('themeOverride', v as ToastTheme | 'sync')}
                  data={[
                    { value: 'sync', label: 'Sync' },
                    { value: 'system', label: 'System' },
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark' },
                  ]}
                  aria-label="Toaster theme"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">Swipe direction</p>
                <SegmentedControl
                  size="xs"
                  fullWidth
                  value={cfg.swipeDirection}
                  onChange={(v) => cfg.setConfig('swipeDirection', v as ToastSwipeDirection)}
                  data={[
                    { value: 'both', label: 'Both' },
                    { value: 'right', label: 'Right' },
                    { value: 'left', label: 'Left' },
                    { value: 'none', label: 'None' },
                  ]}
                  aria-label="Swipe direction"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">Text direction</p>
                <SegmentedControl
                  size="xs"
                  fullWidth
                  value={cfg.dir}
                  onChange={(v) => cfg.setConfig('dir', v as ToastDir)}
                  data={[
                    { value: 'ltr', label: 'LTR' },
                    { value: 'rtl', label: 'RTL' },
                  ]}
                  aria-label="Text direction"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Slider
                size="sm"
                label="Visible max"
                min={1}
                max={8}
                value={cfg.visibleToasts}
                showValue
                onValueChange={(v) => cfg.setConfig('visibleToasts', v)}
              />
              <Slider
                size="sm"
                label="Offset"
                min={8}
                max={48}
                step={2}
                value={cfg.offset}
                showValue
                formatValue={(v) => `${v}px`}
                onValueChange={(v) => cfg.setConfig('offset', v)}
              />
              <Slider
                size="sm"
                label="Gap"
                min={4}
                max={28}
                step={2}
                value={cfg.gap}
                showValue
                formatValue={(v) => `${v}px`}
                onValueChange={(v) => cfg.setConfig('gap', v)}
              />
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <Switch
                size="sm"
                label="Rich colors"
                description="Tinted variant backgrounds"
                checked={cfg.richColors}
                onCheckedChange={(v) => cfg.setConfig('richColors', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Deck stack (collapsed)"
                description="Fan out on hover or focus"
                checked={!cfg.expand}
                onCheckedChange={(v) => cfg.setConfig('expand', !v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Invert surface"
                description="High-contrast flipped theme"
                checked={cfg.invert}
                onCheckedChange={(v) => cfg.setConfig('invert', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Progress bar"
                description="Accent-tinted countdown"
                checked={cfg.showProgress}
                onCheckedChange={(v) => cfg.setConfig('showProgress', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Close button"
                description="Manual dismiss control"
                checked={cfg.showClose}
                onCheckedChange={(v) => cfg.setConfig('showClose', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Variant icons"
                description="Leading status glyphs"
                checked={cfg.showIcon}
                onCheckedChange={(v) => cfg.setConfig('showIcon', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Rounded corners"
                description="Uses --kut-radius"
                checked={cfg.rounded}
                onCheckedChange={(v) => cfg.setConfig('rounded', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Deduplicate"
                description="Refresh identical toasts"
                checked={cfg.dedupe}
                onCheckedChange={(v) => cfg.setConfig('dedupe', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Dismissible"
                description="Swipe, Escape & close button"
                checked={cfg.dismissible}
                onCheckedChange={(v) => cfg.setConfig('dismissible', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
              <Switch
                size="sm"
                label="Pause on hover"
                description="Freezes timer & bar"
                checked={cfg.pauseOnHover}
                onCheckedChange={(v) => cfg.setConfig('pauseOnHover', v)}
                wrapperClassName="rounded-lg border border-border/70 bg-background/70 px-3 py-2"
              />
            </div>
          </Card>

          <div className="flex min-w-0 flex-col gap-5">
            <Card className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4 text-[var(--brand-fg)]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-foreground">Quick-fire previews</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="success" size="xs" onClick={() => toast.success('Saved changes', { description: 'All edits synced to cloud.' })}>
                  Success
                </Button>
                <Button variant="danger" size="xs" onClick={() => toast.error('Payment failed', { description: 'Card ending 4242 declined.' })}>
                  Error
                </Button>
                <Button variant="warning" size="xs" onClick={() => toast.warning('Storage 92% full', { description: 'Upgrade or remove old backups.' })}>
                  Warning
                </Button>
                <Button variant="info" size="xs" onClick={() => toast.info('New release ready', { description: 'Version 1.3.0 is live.' })}>
                  Info
                </Button>
                <Button variant="primary" size="xs" onClick={fireBurst}>
                  <Button.Icon>
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button.Icon>
                  <Button.Text>Stack 4 toasts</Button.Text>
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    toast.custom(({ dismiss }) => (
                      <Card className="flex flex-row items-center gap-3 p-3.5 shadow-lg">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                          KT
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold text-foreground">Custom JSX toast</p>
                          <p className="truncate text-xs text-muted-foreground">Built with toast.custom().</p>
                        </div>
                        <Button size="xs" variant="outline" onClick={dismiss}>
                          OK
                        </Button>
                      </Card>
                    ))
                  }
                >
                  <Button.Icon>
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button.Icon>
                  <Button.Text>Custom JSX</Button.Text>
                </Button>
              </div>
            </Card>

            <CodeBlock code={generatedSnippet} language="tsx" filename="App.tsx" className="shadow-sm" />

            <Card className="flex flex-1 flex-col overflow-hidden p-0">
              <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-foreground">History Inspector</h3>
                  <Badge variant="secondary" pill>{history.length}</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="xs"
                  disabled={history.length === 0}
                  onClick={() => clearHistory()}
                >
                  <Button.Icon>
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </Button.Icon>
                  <Button.Text>Clear</Button.Text>
                </Button>
              </div>

              {history.length === 0 ? (
                <Empty className="py-6">
                  <Empty.Header>
                    <Empty.Media variant="icon">
                      <Bell className="h-4 w-4" aria-hidden="true" />
                    </Empty.Media>
                    <Empty.Title className="text-xs">No notifications yet</Empty.Title>
                    <Empty.Description className="text-xs">
                      Trigger any toast to inspect <Code>toast.getHistory()</Code> live.
                    </Empty.Description>
                  </Empty.Header>
                </Empty>
              ) : (
                <ul className="max-h-52 divide-y divide-border/70 overflow-y-auto">
                  {history.slice(0, 8).map((entry) => (
                    <li key={entry.id} className="flex items-center gap-3 px-4 py-2.5 text-xs">
                      <span
                        className={cn('h-2 w-2 shrink-0 rounded-full', VARIANT_DOTS[entry.variant])}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                        {typeof entry.title === 'string' || typeof entry.title === 'number'
                          ? entry.title
                          : entry.variant}
                      </span>
                      <Badge variant="outline" size="sm" className="font-mono">
                        {entry.reason ?? 'active'}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
