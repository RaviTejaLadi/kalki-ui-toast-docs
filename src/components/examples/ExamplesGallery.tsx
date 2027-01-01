import { useState, type ReactNode } from 'react';
import {
  CheckCircle2,
  Code2,
  Compass,
  Keyboard,
  Layers,
  Loader,
  MousePointerClick,
  Palette,
  ShieldAlert,
  Sparkles,
  Timer,
  Undo2,
  UploadCloud,
  MessageSquare,
} from 'lucide-react';
import { toast, useToast, type ToastVariant } from 'kalki-ui-toast';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils';

const ALL_VARIANTS: Array<{ value: ToastVariant; label: string; dot: string; fn: () => string }> = [
  { value: 'default', label: 'Default', dot: 'bg-zinc-400', fn: () => toast('Simple notification') },
  { value: 'primary', label: 'Primary', dot: 'bg-blue-500', fn: () => toast.primary('Branded update') },
  { value: 'secondary', label: 'Secondary', dot: 'bg-slate-500', fn: () => toast.secondary('Saved locally') },
  { value: 'success', label: 'Success', dot: 'bg-emerald-500', fn: () => toast.success('Operation complete') },
  { value: 'info', label: 'Info', dot: 'bg-sky-500', fn: () => toast.info('Update available') },
  { value: 'warning', label: 'Warning', dot: 'bg-amber-500', fn: () => toast.warning('Low disk space') },
  { value: 'danger', label: 'Danger', dot: 'bg-rose-500', fn: () => toast.danger('Request failed') },
  { value: 'help', label: 'Help', dot: 'bg-violet-500', fn: () => toast.help('Press Alt+T for focus') },
  { value: 'light', label: 'Light', dot: 'bg-white border border-zinc-400', fn: () => toast.light('Light surface toast') },
  { value: 'dark', label: 'Dark', dot: 'bg-zinc-900 border border-zinc-600', fn: () => toast.dark('Dark surface toast') },
];

const fakeSave = (shouldFail = false) =>
  new Promise<{ file: string }>((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error('Network error — please retry'));
      else resolve({ file: 'report-q4.pdf' });
    }, 1500);
  });

function ExampleTile({
  icon,
  title,
  description,
  badge,
  code,
  children,
  className,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  badge?: ReactNode;
  code: string;
  children: ReactNode;
  className?: string;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <article className={cn('studio-card flex min-w-0 flex-col overflow-hidden', className)}>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-fg)]">
            {icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-foreground">{title}</h3>
              {badge}
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-1">{children}</div>
      </div>

      <div className="flex items-center justify-between border-t border-border/80 bg-muted/35 px-4 py-2">
        <span className="font-mono text-[11px] text-muted-foreground">Live preview</span>
        <button
          type="button"
          onClick={() => setShowCode((v) => !v)}
          aria-expanded={showCode}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          {showCode ? 'Hide code' : 'View code'}
        </button>
      </div>

      {showCode && (
        <div className="border-t border-border/80 p-3">
          <CodeBlock code={code} language="tsx" />
        </div>
      )}
    </article>
  );
}

function HookCard() {
  const { addToast, dismissAll, toasts, history } = useToast();

  return (
    <ExampleTile
      icon={<Code2 className="h-4 w-4" />}
      title="useToast() hook"
      description="Subscribe to the live queue and history from any component without needing ToastProvider."
      badge={<Badge tone="brand">{toasts.length} / {history.length}</Badge>}
      code={`const { toasts, history, addToast, dismissAll } = useToast();

addToast({
  title: "Draft saved",
  description: "Synced with workspace.",
  variant: "success",
});`}
    >
      <Button
        variant="outline"
        size="xs"
        onClick={() =>
          addToast({
            title: 'Draft saved',
            description: 'Synced with workspace.',
            variant: 'success',
          })
        }
      >
        addToast()
      </Button>
      <Button
        variant="outline"
        size="xs"
        onClick={() =>
          addToast({
            message: 'Legacy message alias',
            autoClose: 3500,
            variant: 'info',
          })
        }
      >
        Legacy alias
      </Button>
      <Button variant="outline" size="xs" onClick={() => dismissAll()}>
        dismissAll()
      </Button>
    </ExampleTile>
  );
}

export function ExamplesGallery() {
  const handleBomb = () => {
    ALL_VARIANTS.forEach((item, index) => {
      setTimeout(() => {
        item.fn();
      }, index * 140);
    });
  };

  return (
    <section id="examples" className="scroll-mt-16 py-16 sm:py-20">
      <div className="site-container">
        <SectionHeader
          eyebrow="Examples Gallery"
          title="Every pattern, ready to copy"
          description="Click any action to fire a real notification, then toggle View code for the exact TypeScript snippet."
        />

        {/* Wide Variants Showcase */}
        <div className="studio-card mb-5 p-5 sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-fg)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-foreground">All 10 built-in variants</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Every variant now has its own first-class helper including <code className="font-mono text-xs text-foreground">toast.light()</code> and <code className="font-mono text-xs text-foreground">toast.dark()</code>.
                </p>
              </div>
            </div>
            <Button variant="primary" size="sm" onClick={handleBomb}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Toast bomb (all 10)
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
            {ALL_VARIANTS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={item.fn}
                className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-background/70 px-3 py-2.5 text-left transition-all hover:border-[var(--brand-border)] hover:bg-card hover:shadow-sm"
              >
                <span className={cn('h-2.5 w-2.5 shrink-0 rounded-full', item.dot)} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-foreground">{item.label}</span>
                  <span className="block truncate font-mono text-[10.5px] text-muted-foreground">
                    toast.{item.value}()
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Example cards grid */}
        <div className="grid items-start gap-5 md:grid-cols-2">
          <ExampleTile
            icon={<MousePointerClick className="h-4 w-4" />}
            title="Actions & descriptions"
            description="Add a supporting line, primary & cancel buttons, and preventDismiss for persistent workflows."
            code={`toast("File deleted", {
  description: "report.pdf was moved to trash.",
  action: {
    label: "Undo",
    onClick: () => toast.success("File restored"),
  },
  cancel: {
    label: "Keep",
    onClick: () => {},
  },
});`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.success('Order confirmed', {
                  description: 'Order #12345 is being prepared.',
                  action: { label: 'View', onClick: () => toast.info('Opening order #12345') },
                })
              }
            >
              With action
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast('File deleted', {
                  description: 'report.pdf was moved to trash.',
                  icon: <Undo2 className="h-4 w-4" />,
                  action: { label: 'Undo', onClick: () => toast.success('File restored') },
                  cancel: { label: 'Dismiss', onClick: () => {} },
                })
              }
            >
              Action + cancel
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.info('Update ready', {
                  description: 'Click Refresh stays open until dismissed.',
                  action: {
                    label: 'Ping',
                    preventDismiss: true,
                    onClick: () => toast.success('Action ran without closing!'),
                  },
                })
              }
            >
              preventDismiss
            </Button>
          </ExampleTile>

          <ExampleTile
            icon={<Loader className="h-4 w-4" />}
            title="Promises & updates"
            description="Loading stays sticky even if duration is set, then automatically swaps the spinner for the result icon."
            badge={<Badge tone="emerald">Fixed in 1.3</Badge>}
            code={`toast.promise(saveFile(), {
  loading: "Uploading report…",
  success: (data) => ({
    title: "Uploaded",
    description: data.file,
  }),
  error: (err) => err.message,
  finally: () => console.log("settled"),
});`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.promise(
                  fakeSave(false),
                  {
                    loading: 'Uploading report…',
                    success: (data) => ({
                      title: 'Upload complete',
                      description: `${data.file} is ready.`,
                    }),
                    error: (err) => (err instanceof Error ? err.message : 'Failed'),
                  },
                  { duration: 3500 }
                )
              }
            >
              Promise success
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() => {
                toast
                  .promise(fakeSave(true), {
                    loading: 'Connecting to API…',
                    success: 'Connected',
                    error: (err) => (err instanceof Error ? err.message : 'Failed'),
                  })
                  .catch(() => {});
              }}
            >
              Promise error
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() => {
                const id = toast.loading('Processing video…');
                setTimeout(() => {
                  toast.update(id, {
                    variant: 'success',
                    title: 'Ready to share',
                    description: 'Spinner replaced automatically.',
                    duration: 4000,
                  });
                }, 1500);
              }}
            >
              Loading → update
            </Button>
          </ExampleTile>

          <ExampleTile
            icon={<Sparkles className="h-4 w-4" />}
            title="Custom headless JSX"
            description="Render completely custom cards with toast.custom({ id, visible, dismiss }) — zero default chrome."
            badge={<Badge tone="sky">New</Badge>}
            code={`toast.custom(({ dismiss }) => (
  <div className="flex items-center gap-3
    rounded-xl border bg-card p-3.5 shadow-lg">
    <Avatar />
    <div className="flex-1">
      <strong>Maya</strong>
      <p>Shipped the v1.3 docs!</p>
    </div>
    <button onClick={dismiss}>Reply</button>
  </div>
));`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.custom(
                  ({ dismiss }) => (
                    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-lg">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-xs font-bold text-white">
                        MP
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-foreground">Maya Patel</p>
                        <p className="truncate text-xs text-muted-foreground">Just shipped the v1.3 docs revamp!</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          toast.info('Opening chat thread…');
                          dismiss();
                        }}
                        className="rounded-lg bg-[var(--brand)] px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                      >
                        Reply
                      </button>
                    </div>
                  ),
                  { duration: 6000 }
                )
              }
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Chat message
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.custom(
                  ({ dismiss }) => (
                    <div className="rounded-xl border border-border bg-card p-3.5 shadow-lg">
                      <div className="flex items-center gap-2.5">
                        <UploadCloud className="h-4 w-4 text-[var(--brand-fg)]" aria-hidden="true" />
                        <span className="flex-1 text-[13px] font-semibold text-foreground">Uploading bundle.zip</span>
                        <span className="font-mono text-[11px] text-muted-foreground">78%</span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-[78%] rounded-full bg-[var(--brand)]" />
                      </div>
                      <div className="mt-2 flex justify-end">
                        <button type="button" onClick={dismiss} className="text-[11px] font-medium text-muted-foreground hover:text-foreground">
                          Hide
                        </button>
                      </div>
                    </div>
                  ),
                  { duration: 5000 }
                )
              }
            >
              <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
              Upload card
            </Button>
          </ExampleTile>

          <ExampleTile
            icon={<Compass className="h-4 w-4" />}
            title="Per-toast position & rich styles"
            description="Route a single urgent alert to top-center, toggle richColors, or invert surface contrast per toast."
            badge={<Badge tone="sky">New</Badge>}
            code={`toast.error("Connection lost", {
  position: "top-center",
  richColors: true,
});

toast.success("Inverted card", {
  invert: true,
});`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.error('Connection lost', {
                  position: 'top-center',
                  description: 'Routed to top-center without a second Toaster.',
                  richColors: true,
                })
              }
            >
              Top-center alert
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.success('High-contrast toast', {
                  invert: true,
                  richColors: false,
                  description: 'Uses invert: true for instant contrast.',
                })
              }
            >
              Inverted
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.info('Rich tinted info', {
                  richColors: true,
                  description: 'Subtle semantic tint for both modes.',
                })
              }
            >
              Rich colors
            </Button>
          </ExampleTile>

          <ExampleTile
            icon={<Timer className="h-4 w-4" />}
            title="Lifecycle, dedupe & lock"
            description="Control duration, lock critical toasts with dismissible: false, or prevent duplicates with dedupe."
            code={`toast.success("Copied link", { dedupe: true });

const id = toast.warning("Saving…", {
  duration: false,
  dismissible: false,
});
setTimeout(() => toast.dismiss(id), 2500);`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.success('Copied link', {
                  description: 'Spam-click to see timer refresh instead of stacking.',
                  dedupe: true,
                })
              }
            >
              Dedupe toast
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() => {
                const id = toast.warning('Locked for 2.5s', {
                  description: 'dismissible: false hides close & disables swipe.',
                  duration: false,
                  dismissible: false,
                  icon: <ShieldAlert className="h-4 w-4" />,
                });
                setTimeout(() => toast.dismiss(id), 2500);
              }}
            >
              Non-dismissible
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.info('Auto-close callback', {
                  duration: 2200,
                  onAutoClose: () => toast.success('onAutoClose fired!'),
                })
              }
            >
              onAutoClose
            </Button>
          </ExampleTile>

          <ExampleTile
            icon={<Palette className="h-4 w-4" />}
            title="Custom styling & CSS variables"
            description="Apply gradients, custom palettes, or override --kut-* variables inline or globally on .kalki-ui-toast."
            code={`toast("Gradient toast", {
  style: {
    background: "linear-gradient(120deg, #6366f1, #ec4899)",
    color: "#fff",
    borderColor: "transparent",
  },
});`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast('Sunset gradient', {
                  description: 'Inline style override with crisp white text.',
                  icon: <CheckCircle2 className="h-4 w-4 text-white" />,
                  style: {
                    background: 'linear-gradient(120deg, #5b46f6, #ec4899)',
                    color: '#ffffff',
                    borderColor: 'transparent',
                    ['--kut-fg' as string]: '#ffffff',
                    ['--kut-muted' as string]: 'rgba(255,255,255,0.85)',
                    ['--kut-accent' as string]: '#ffffff',
                  },
                })
              }
            >
              Gradient
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.secondary('Minimal pill', {
                  icon: false,
                  showClose: false,
                  duration: 2800,
                  style: { borderRadius: '999px', paddingInline: '6px' },
                })
              }
            >
              Minimal pill
            </Button>
          </ExampleTile>

          <HookCard />

          <ExampleTile
            icon={<Keyboard className="h-4 w-4" />}
            title="Keyboard & RTL accessibility"
            description="Press Alt+T to focus the toast region, Tab through controls, and press Escape to dismiss. Full RTL support."
            code={`<Toaster hotkey="Alt+T" dir="auto" />

toast.success("تم الحفظ بنجاح", {
  description: "تمت مزامنة التغييرات.",
});`}
          >
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.help('Press Alt+T now', {
                  description: 'Then press Escape to dismiss while focused.',
                  duration: 8000,
                })
              }
            >
              Keyboard demo
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast.success('تم الحفظ بنجاح', {
                  description: 'تمت مزامنة جميع التغييرات.',
                  style: { direction: 'rtl' },
                })
              }
            >
              RTL Arabic
            </Button>
          </ExampleTile>
        </div>
      </div>
    </section>
  );
}
