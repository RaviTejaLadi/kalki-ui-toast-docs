import { useMemo } from 'react';
import {
  Bell,
  Clock,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Zap,
  Layers,
  Sparkles,
} from 'lucide-react';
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
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const POSITIONS: { value: ToastPosition; label: string; short: string; posClass: string }[] = [
  { value: 'top-left', label: 'Top left', short: 'TL', posClass: 'top-2.5 left-2.5' },
  { value: 'top-center', label: 'Top center', short: 'TC', posClass: 'top-2.5 left-1/2 -translate-x-1/2' },
  { value: 'top-right', label: 'Top right', short: 'TR', posClass: 'top-2.5 right-2.5' },
  { value: 'bottom-left', label: 'Bottom left', short: 'BL', posClass: 'bottom-2.5 left-2.5' },
  { value: 'bottom-center', label: 'Bottom center', short: 'BC', posClass: 'bottom-2.5 left-1/2 -translate-x-1/2' },
  { value: 'bottom-right', label: 'Bottom right', short: 'BR', posClass: 'bottom-2.5 right-2.5' },
];

const DURATION_PRESETS: { label: string; value: number | false }[] = [
  { label: '2s', value: 2000 },
  { label: '4.5s', value: 4500 },
  { label: '8s', value: 8000 },
  { label: 'Sticky', value: false },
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

function ToggleRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-border/70 bg-background/70 px-3 py-2 text-left transition-colors hover:border-foreground/20"
    >
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-foreground">{label}</p>
        {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
      </div>
      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-[var(--brand)]' : 'bg-muted-foreground/30'
        )}
      >
        <span
          className={cn(
            'inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
          )}
        />
      </span>
    </button>
  );
}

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
    <section id="playground" className="band-subtle scroll-mt-16 py-16 sm:py-20">
      <div className="site-container relative">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Interactive Studio"
            title="Configure <Toaster /> live"
            description="Every toggle updates the real toaster mounted on this page and rewrites the copy-paste snippet instantly."
            className="mb-8"
          />
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <Badge tone="brand">{toasts.length} active</Badge>
            <Button variant="ghost" size="xs" onClick={() => cfg.resetConfig()}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset defaults
            </Button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Controls Panel */}
          <div className="studio-card space-y-6 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[var(--brand-fg)]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-foreground">Viewport &amp; Behavior</h3>
              </div>
              <Button variant="outline" size="xs" onClick={() => toast.dismiss()}>
                Clear active
              </Button>
            </div>

            {/* Position picker */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Position — <span className="font-mono text-foreground">{cfg.position}</span>
              </p>
              <div className="playground-stage relative h-36 overflow-hidden rounded-xl border border-border">
                {POSITIONS.map(({ value, label, short, posClass }) => {
                  const active = cfg.position === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-label={label}
                      aria-pressed={active}
                      onClick={() => {
                        cfg.setConfig('position', value);
                        toast.success(`Moved to ${value}`, {
                          description: 'Click any trigger below to stack here.',
                        });
                      }}
                      className={cn(
                        'absolute min-w-[2.7rem] rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all',
                        posClass,
                        active
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-white shadow-sm shadow-[var(--brand)]/30'
                          : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                      )}
                    >
                      {short}
                    </button>
                  );
                })}
                <div className="pointer-events-none flex h-full items-center justify-center">
                  <span className="rounded-lg border border-dashed border-border bg-card/75 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-sm">
                    Viewport
                  </span>
                </div>
              </div>
            </div>

            {/* Quick segmented choices */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold text-foreground">Duration</p>
                <div className="grid grid-cols-4 gap-1 rounded-lg border border-border bg-muted/40 p-1">
                  {DURATION_PRESETS.map((preset) => {
                    const active = cfg.duration === preset.value;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => cfg.setConfig('duration', preset.value)}
                        className={cn(
                          'rounded-md py-1.5 text-[11.5px] font-medium transition-colors',
                          active
                            ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-foreground">Theme</p>
                <div className="grid grid-cols-4 gap-1 rounded-lg border border-border bg-muted/40 p-1">
                  {(['sync', 'system', 'light', 'dark'] as const).map((mode) => {
                    const active = cfg.themeOverride === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => cfg.setConfig('themeOverride', mode as ToastTheme | 'sync')}
                        className={cn(
                          'rounded-md py-1.5 text-[11.5px] font-medium capitalize transition-colors',
                          active
                            ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-foreground">Swipe direction</p>
                <div className="grid grid-cols-4 gap-1 rounded-lg border border-border bg-muted/40 p-1">
                  {(['both', 'right', 'left', 'none'] as ToastSwipeDirection[]).map((dir) => {
                    const active = cfg.swipeDirection === dir;
                    return (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => cfg.setConfig('swipeDirection', dir)}
                        className={cn(
                          'rounded-md py-1.5 text-[11.5px] font-medium capitalize transition-colors',
                          active
                            ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {dir}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-foreground">Text direction</p>
                <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-muted/40 p-1">
                  {(['ltr', 'rtl'] as ToastDir[]).map((d) => {
                    const active = cfg.dir === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => cfg.setConfig('dir', d)}
                        className={cn(
                          'rounded-md py-1.5 font-mono text-[11.5px] font-medium uppercase transition-colors',
                          active
                            ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-medium text-foreground">
                  <span>Visible max</span>
                  <span className="font-mono text-muted-foreground">{cfg.visibleToasts}</span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={cfg.visibleToasts}
                  onChange={(e) => cfg.setConfig('visibleToasts', Number(e.target.value))}
                  className="studio-range"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-medium text-foreground">
                  <span>Offset</span>
                  <span className="font-mono text-muted-foreground">{cfg.offset}px</span>
                </span>
                <input
                  type="range"
                  min={8}
                  max={48}
                  step={2}
                  value={cfg.offset}
                  onChange={(e) => cfg.setConfig('offset', Number(e.target.value))}
                  className="studio-range"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex justify-between text-xs font-medium text-foreground">
                  <span>Gap</span>
                  <span className="font-mono text-muted-foreground">{cfg.gap}px</span>
                </span>
                <input
                  type="range"
                  min={4}
                  max={28}
                  step={2}
                  value={cfg.gap}
                  onChange={(e) => cfg.setConfig('gap', Number(e.target.value))}
                  className="studio-range"
                />
              </label>
            </div>

            {/* Feature switches */}
            <div className="grid gap-2 sm:grid-cols-2">
              <ToggleRow
                label="Rich colors"
                hint="Tinted variant backgrounds"
                checked={cfg.richColors}
                onChange={(v) => cfg.setConfig('richColors', v)}
              />
              <ToggleRow
                label="Deck stack (collapsed)"
                hint="Fan out on hover or focus"
                checked={!cfg.expand}
                onChange={(v) => cfg.setConfig('expand', !v)}
              />
              <ToggleRow
                label="Invert surface"
                hint="High-contrast flipped theme"
                checked={cfg.invert}
                onChange={(v) => cfg.setConfig('invert', v)}
              />
              <ToggleRow
                label="Progress bar"
                hint="Accent-tinted countdown"
                checked={cfg.showProgress}
                onChange={(v) => cfg.setConfig('showProgress', v)}
              />
              <ToggleRow
                label="Close button"
                hint="Manual dismiss control"
                checked={cfg.showClose}
                onChange={(v) => cfg.setConfig('showClose', v)}
              />
              <ToggleRow
                label="Variant icons"
                hint="Leading status glyphs"
                checked={cfg.showIcon}
                onChange={(v) => cfg.setConfig('showIcon', v)}
              />
              <ToggleRow
                label="Rounded corners"
                hint="Uses --kut-radius"
                checked={cfg.rounded}
                onChange={(v) => cfg.setConfig('rounded', v)}
              />
              <ToggleRow
                label="Deduplicate"
                hint="Refresh identical toasts"
                checked={cfg.dedupe}
                onChange={(v) => cfg.setConfig('dedupe', v)}
              />
              <ToggleRow
                label="Dismissible"
                hint="Swipe, Escape & close button"
                checked={cfg.dismissible}
                onChange={(v) => cfg.setConfig('dismissible', v)}
              />
              <ToggleRow
                label="Pause on hover"
                hint="Freezes timer & bar"
                checked={cfg.pauseOnHover}
                onChange={(v) => cfg.setConfig('pauseOnHover', v)}
              />
            </div>
          </div>

          {/* Right column: Fire triggers + Live code + History */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="studio-card p-5">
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
                <Button
                  variant="primary"
                  size="xs"
                  onClick={fireBurst}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Stack 4 toasts
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    toast.custom(({ dismiss }) => (
                      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-lg">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                          KT
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold text-foreground">Custom JSX toast</p>
                          <p className="truncate text-xs text-muted-foreground">Built with toast.custom().</p>
                        </div>
                        <button
                          type="button"
                          onClick={dismiss}
                          className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground hover:bg-muted"
                        >
                          OK
                        </button>
                      </div>
                    ))
                  }
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Custom JSX
                </Button>
              </div>
            </div>

            <CodeBlock code={generatedSnippet} language="tsx" filename="App.tsx" className="shadow-sm" />

            {/* Live history inspector */}
            <div className="studio-card flex flex-1 flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-foreground">History Inspector</h3>
                  <Badge tone="neutral">{history.length}</Badge>
                </div>
                <button
                  type="button"
                  onClick={() => clearHistory()}
                  disabled={history.length === 0}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              </div>

              {history.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
                  <Bell className="mb-2 h-5 w-5 text-muted-foreground/60" aria-hidden="true" />
                  <p className="text-xs font-medium text-foreground">No notifications yet</p>
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                    Trigger any toast to inspect <code className="font-mono">toast.getHistory()</code> live.
                  </p>
                </div>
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
                      <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {entry.reason ?? 'active'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
