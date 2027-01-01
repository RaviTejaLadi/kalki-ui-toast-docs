import { useMemo, useState, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PropTable, type PropRow } from './PropTable';

const TOC = [
  { id: 'api-exports', label: 'Exports' },
  { id: 'api-methods', label: 'toast() methods' },
  { id: 'api-toaster', label: 'Toaster props' },
  { id: 'api-options', label: 'Toast options' },
  { id: 'api-hook', label: 'useToast() hook' },
  { id: 'api-css', label: 'CSS variables' },
];

const EXPORTS_ROWS: PropRow[] = [
  { name: 'toast', type: 'function & namespace', description: 'Imperative API callable from anywhere once <Toaster /> is mounted.' },
  { name: 'Toaster', type: 'component', description: 'Viewport portal that renders grouped toast stacks and handles announcements & hotkeys.' },
  { name: 'useToast', type: 'hook', description: 'Tear-free React hook (useSyncExternalStore) exposing queue, history, and controls.' },
  { name: 'Toast', type: 'component', description: 'Presentational toast card for custom previews or standalone layouts.' },
  { name: 'ToastProvider', type: 'component', description: 'Optional defaults context provider for shared <Toaster /> config.' },
  { name: 'ToastContainer', type: 'component', description: 'Deprecated alias of Toaster kept for backward compatibility.' },
  { name: 'TOAST_SCOPE_CLASS', type: '"kalki-ui-toast"', description: 'Root CSS scope class protecting host application styles.' },
];

const METHOD_ROWS: PropRow[] = [
  { name: 'toast(message, options?)', type: '(ReactNode | ToastOptions, ToastOptions?) => string', description: 'Creates a default toast and returns its string id.' },
  { name: 'toast.success / info / warning', type: 'ToastHandler', description: 'Semantic status helpers for positive, neutral, and cautionary updates.' },
  { name: 'toast.error / toast.danger', type: 'ToastHandler', description: 'Error helpers mapped to the danger variant (high-priority alert role).' },
  { name: 'toast.primary / secondary / help', type: 'ToastHandler', description: 'Branded, low-emphasis, and guidance helpers.' },
  { name: 'toast.light / toast.dark', type: 'ToastHandler', description: 'Explicit light and dark surface contrast helpers (new in v1.3.0).' },
  { name: 'toast.message', type: 'ToastHandler', description: 'Explicit alias of toast() default variant.' },
  { name: 'toast.loading', type: 'ToastHandler', description: 'Sticky loading toast with animated spinner; clears automatically on update.' },
  { name: 'toast.custom(render, opts?)', type: '(ToastCustomRenderer, ToastOptions?) => string', description: 'Headless custom JSX toast renderer (unstyled defaults to true).' },
  { name: 'toast.promise(p, msgs, opts?)', type: '<T>(Promise<T> | () => Promise<T>, ToastPromiseMessages<T>, ToastOptions?) => Promise<T>', description: 'Sticky loading state that settles into success/error with optional finally().' },
  { name: 'toast.update(id, opts)', type: '(string, ToastOptions) => string', description: 'Update an existing toast in place; refreshes timer and replaces auto-spinner.' },
  { name: 'toast.dismiss(id?, reason?)', type: '(string?, ToastDismissReason?) => void', description: 'Dismiss one toast by id, or all active toasts when id is omitted.' },
  { name: 'toast.isActive(id)', type: '(string) => boolean', description: 'Returns whether a toast with the given id is currently active.' },
  { name: 'toast.getAll()', type: '() => ToastRecord[]', description: 'Returns the current immutable active queue snapshot (newest first).' },
  { name: 'toast.getHistory()', type: '() => ToastHistoryEntry[]', description: 'Returns recent created/dismissed entries including dismissal reason.' },
  { name: 'toast.clearHistory()', type: '() => void', description: 'Clears the stored notification history buffer.' },
];

const TOASTER_ROWS: PropRow[] = [
  { name: 'position', type: 'ToastPosition', default: "'bottom-right'", description: 'Default edge/corner placement. Individual toasts may override.' },
  { name: 'duration', type: 'number | false', default: '5000', description: 'Default auto-dismiss duration in ms; false makes toasts sticky.' },
  { name: 'visibleToasts', type: 'number', default: '5', description: 'Max visible toasts; oldest drop with reason "overflow".' },
  { name: 'offset', type: 'number', default: '16', description: 'Inset from viewport edge in pixels.' },
  { name: 'gap', type: 'number', default: '14', description: 'Vertical spacing between stacked toasts in pixels.' },
  { name: 'theme', type: "'light' | 'dark' | 'system'", default: "'system'", description: 'Color scheme; system tracks prefers-color-scheme live.' },
  { name: 'richColors', type: 'boolean', default: 'false', description: 'Apply WCAG-tuned tinted backgrounds & borders for variants.' },
  { name: 'invert', type: 'boolean', default: 'false', description: 'Invert surface contrast relative to the active theme.' },
  { name: 'expand', type: 'boolean', default: 'true', description: 'Pass false for overlapping deck stacking that fans out on hover/focus.' },
  { name: 'showClose / closeButton', type: 'boolean', default: 'true', description: 'Display manual close button unless overridden per toast.' },
  { name: 'showIcon', type: 'boolean', default: 'true', description: 'Display leading default variant icons.' },
  { name: 'showProgress', type: 'boolean', default: 'false', description: 'Render accent-tinted countdown bar when duration is numeric.' },
  { name: 'dismissible', type: 'boolean', default: 'true', description: 'Allow close button, swipe-to-dismiss, and Escape dismissal.' },
  { name: 'swipeDirection', type: "'left' | 'right' | 'both' | 'none'", default: "'both'", description: 'Allowed horizontal swipe gesture direction.' },
  { name: 'pauseOnHover', type: 'boolean', default: 'true', description: 'Pause countdown while pointer hovers a toast.' },
  { name: 'pauseOnFocusLoss', type: 'boolean', default: 'true', description: 'Pause countdown while the browser window is unfocused.' },
  { name: 'rounded', type: 'boolean', default: 'true', description: 'Toggle --kut-radius corner rounding.' },
  { name: 'unstyled', type: 'boolean', default: 'false', description: 'Skip default card styles for pure custom/Tailwind styling.' },
  { name: 'dir', type: "'ltr' | 'rtl' | 'auto'", default: "'auto'", description: 'Text direction for cards and progress bar origin.' },
  { name: 'hotkey', type: 'string | false', default: "'Alt+T'", description: 'Keyboard combo focusing the toast region; false disables.' },
  { name: 'dedupe', type: 'boolean', default: 'false', description: 'Refresh matching active toasts instead of stacking duplicates.' },
  { name: 'maxHistory', type: 'number', default: '50', description: 'Maximum entries kept in toast.getHistory().' },
  { name: 'toastOptions', type: 'Partial<ToastOptions>', default: 'undefined', description: 'Default per-toast options merged under each call.' },
  { name: 'portalContainer', type: 'HTMLElement | null', default: 'document.body', description: 'Custom DOM container target for the portal.' },
  { name: 'label', type: 'string', default: "'Notifications'", description: 'Accessible name for the landmark region.' },
];

const OPTIONS_ROWS: PropRow[] = [
  { name: 'title / message', type: 'ReactNode', description: 'Primary toast heading (message kept as legacy alias).' },
  { name: 'description', type: 'ReactNode', description: 'Optional secondary line beneath the heading.' },
  { name: 'variant', type: 'ToastVariant', default: "'default'", description: 'One of 10 built-in semantic or surface variants.' },
  { name: 'position', type: 'ToastPosition', default: 'Toaster default', description: 'Override viewport edge for this single toast.' },
  { name: 'duration / autoClose', type: 'number | false', default: '5000', description: 'Auto-dismiss delay in ms (false = sticky).' },
  { name: 'icon', type: 'ReactNode | false', default: 'variant icon', description: 'Custom leading icon, or false to hide.' },
  { name: 'action / cancel', type: 'ToastAction', description: '{ label, onClick(event?), preventDismiss?, className?, style? }.' },
  { name: 'showClose / closeButton', type: 'boolean', default: 'true', description: 'Show or hide close button on this toast.' },
  { name: 'dismissible', type: 'boolean', default: 'true', description: 'Lock toast against manual dismissal when false.' },
  { name: 'showProgress', type: 'boolean', default: 'false', description: 'Show countdown progress bar for this toast.' },
  { name: 'richColors / invert', type: 'boolean', description: 'Per-toast surface tint or inverted contrast override.' },
  { name: 'rounded / unstyled', type: 'boolean', description: 'Per-toast border radius or headless chrome override.' },
  { name: 'dedupe', type: 'boolean', description: 'Prevent stacking duplicates matching variant/title/description.' },
  { name: 'id', type: 'string', default: 'auto', description: 'Stable id for idempotent in-place updates.' },
  { name: 'testId', type: 'string', description: 'Sets data-testid on the toast root element.' },
  { name: 'onDismiss', type: '(id, reason?) => void', description: 'Called on removal with manual | auto | programmatic | overflow.' },
  { name: 'onAutoClose', type: '(id) => void', description: 'Called when duration elapses.' },
  { name: 'className / style', type: 'string / CSSProperties', description: 'Extra class names or inline CSS properties.' },
];

const HOOK_ROWS: PropRow[] = [
  { name: 'toasts', type: 'ToastRecord[]', description: 'Reactive active queue (newest first).' },
  { name: 'history', type: 'ToastHistoryEntry[]', description: 'Reactive list of recent and dismissed entries.' },
  { name: 'addToast', type: '(options: ToastOptions) => string', description: 'Enqueue or update a toast; returns its id.' },
  { name: 'dismiss / dismissAll', type: '(id?) => void / () => void', description: 'Dismiss one toast or clear all active toasts.' },
  { name: 'update', type: '(id: string, options: ToastOptions) => void', description: 'Update an existing toast in place.' },
  { name: 'isActive', type: '(id: string) => boolean', description: 'Check if a toast id is currently active.' },
  { name: 'clearHistory', type: '() => void', description: 'Empty the stored notification history.' },
  { name: 'removeToast', type: '(id: string | number) => void', description: 'Deprecated alias of dismiss(String(id)).' },
];

const CSS_ROWS: PropRow[] = [
  { name: '--kut-width', type: 'length', default: '356px', description: 'Maximum toast card width.' },
  { name: '--kut-radius', type: 'length', default: '10px', description: 'Border radius when rounded is enabled.' },
  { name: '--kut-offset', type: 'length', default: '16px', description: 'Viewport edge offset.' },
  { name: '--kut-gap', type: 'length', default: '12px', description: 'Gap between stacked toasts.' },
  { name: '--kut-bg', type: 'color', default: '#ffffff / #0c0c0f', description: 'Card background surface.' },
  { name: '--kut-fg', type: 'color', default: '#111827 / #fafafa', description: 'Primary text foreground.' },
  { name: '--kut-muted', type: 'color', default: '#52525b / #a1a1aa', description: 'Description & close icon foreground.' },
  { name: '--kut-border', type: 'color', default: '#e4e4e7 / #27272a', description: 'Card border color.' },
  { name: '--kut-accent', type: 'color', default: 'variant token', description: 'Icon, progress bar, and focus ring accent.' },
  { name: '--kut-action-bg / fg', type: 'color', description: 'Primary action button background and text.' },
  { name: '--kut-shadow', type: 'shadow', description: 'Card elevation shadow.' },
  { name: '--kut-font', type: 'font-family', default: 'inherit', description: 'Typography stack inside toasts.' },
];

function ApiBlock({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

function filterRows(rows: PropRow[], q: string) {
  if (!q) return rows;
  const lower = q.toLowerCase();
  return rows.filter(
    (r) =>
      r.name.toLowerCase().includes(lower) ||
      r.type.toLowerCase().includes(lower) ||
      String(r.description).toLowerCase().includes(lower)
  );
}

export function ApiReference() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => ({
      exports: filterRows(EXPORTS_ROWS, query),
      methods: filterRows(METHOD_ROWS, query),
      toaster: filterRows(TOASTER_ROWS, query),
      options: filterRows(OPTIONS_ROWS, query),
      hook: filterRows(HOOK_ROWS, query),
      css: filterRows(CSS_ROWS, query),
    }),
    [query]
  );

  return (
    <section id="api" className="scroll-mt-16 py-16 sm:py-20">
      <div className="site-container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="API Reference"
            title="Full surface, cleanly typed"
            description="Complete reference for every component, helper method, hook field, option, and CSS custom property in kalki-ui-toast v1.3.0."
            className="mb-8"
          />

          <div className="relative mb-8 w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter props, methods, vars…"
              aria-label="Filter API reference"
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--brand)] focus:outline-none focus:ring-2 focus:ring-[var(--brand)]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
          {/* Sticky TOC */}
          <nav aria-label="API sections" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              On this page
            </p>
            <ul className="space-y-0.5 border-l border-border">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="-ml-px block border-l-2 border-transparent px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-[var(--brand)] hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Tables */}
          <div className="min-w-0 space-y-12">
            {(!query || filtered.exports.length > 0) && (
              <ApiBlock id="api-exports" title="Exports" description="Import runtime helpers and TypeScript types directly from kalki-ui-toast.">
                {!query && (
                  <CodeBlock
                    language="tsx"
                    filename="imports.ts"
                    code={`import {
  toast,
  Toaster,
  useToast,
  Toast,
  ToastProvider,
  ToastContainer,
  TOAST_SCOPE_CLASS,
} from "kalki-ui-toast";`}
                  />
                )}
                <PropTable caption="Package exports" nameHeader="Export" rows={filtered.exports} />
              </ApiBlock>
            )}

            {(!query || filtered.methods.length > 0) && (
              <ApiBlock id="api-methods" title="toast() methods" description="Imperative notification API callable from any module.">
                <PropTable caption="toast() methods" nameHeader="Method" rows={filtered.methods} />
              </ApiBlock>
            )}

            {(!query || filtered.toaster.length > 0) && (
              <ApiBlock id="api-toaster" title="<Toaster /> props" description="Configure the mounted viewport, animations, stacking, and accessibility behavior.">
                <PropTable caption="Toaster component props" nameHeader="Prop" rows={filtered.toaster} />
              </ApiBlock>
            )}

            {(!query || filtered.options.length > 0) && (
              <ApiBlock id="api-options" title="Toast options" description="Accepted by toast(), helpers, toast.update(), toast.custom(), and useToast().addToast().">
                <PropTable caption="Toast options" nameHeader="Option" rows={filtered.options} />
              </ApiBlock>
            )}

            {(!query || filtered.hook.length > 0) && (
              <ApiBlock id="api-hook" title="useToast() return value" description="Subscribe to the live queue and notification history inside React components.">
                <PropTable caption="useToast return value" nameHeader="Field" rows={filtered.hook} />
              </ApiBlock>
            )}

            {(!query || filtered.css.length > 0) && (
              <ApiBlock id="api-css" title="CSS custom properties" description="Scoped under .kalki-ui-toast with automatic dark overrides via [data-theme='dark'].">
                <PropTable caption="CSS custom properties" nameHeader="Variable" rows={filtered.css} />
              </ApiBlock>
            )}

            {query &&
              filtered.exports.length === 0 &&
              filtered.methods.length === 0 &&
              filtered.toaster.length === 0 &&
              filtered.options.length === 0 &&
              filtered.hook.length === 0 &&
              filtered.css.length === 0 && (
                <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
                  No API entries match &ldquo;{query}&rdquo;.
                </div>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}
