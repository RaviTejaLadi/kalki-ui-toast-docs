import { useState, type ReactNode } from 'react';
import {
  Accessibility,
  ArrowRightLeft,
  Code2,
  Loader,
  Package,
  Palette,
  Sparkles,
} from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils';

type GuideId =
  | 'quickstart'
  | 'promises'
  | 'custom'
  | 'theming'
  | 'a11y'
  | 'hook'
  | 'migration';

const GUIDES: Array<{ id: GuideId; label: string; icon: typeof Package }> = [
  { id: 'quickstart', label: 'Quick Start & Next.js', icon: Package },
  { id: 'promises', label: 'Promises & Updates', icon: Loader },
  { id: 'custom', label: 'Custom Headless UI', icon: Sparkles },
  { id: 'theming', label: 'Theming & CSS Scoping', icon: Palette },
  { id: 'a11y', label: 'Accessibility & Keys', icon: Accessibility },
  { id: 'hook', label: 'Hook & History', icon: Code2 },
  { id: 'migration', label: 'Migration & Compat', icon: ArrowRightLeft },
];

function GuideBlock({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-base font-semibold tracking-tight text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function GuidesSection() {
  const [active, setActive] = useState<GuideId>('quickstart');

  const onTabKeyDown = (event: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % GUIDES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + GUIDES.length) % GUIDES.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = GUIDES.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const next = GUIDES[nextIdx];
    setActive(next.id);
    document.getElementById(`guide-tab-${next.id}`)?.focus();
  };

  return (
    <section id="guides" className="band-subtle scroll-mt-16 py-16 sm:py-20">
      <div className="site-container relative">
        <SectionHeader
          eyebrow="Guides & Recipes"
          title="Built for real-world React apps"
          description="Copy-paste workflows covering Vite, Next.js App Router, async mutations, headless JSX, scoped theming, and WCAG accessibility."
        />

        <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Tablist */}
          <div
            role="tablist"
            aria-label="Documentation guides"
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:sticky lg:top-20 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0"
          >
            {GUIDES.map(({ id, label, icon: Icon }, idx) => {
              const selected = active === id;
              return (
                <button
                  key={id}
                  id={`guide-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(id)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  className={cn(
                    'guide-tab flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors',
                    selected
                      ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                      : 'text-muted-foreground hover:bg-card/60 hover:text-foreground'
                  )}
                >
                  <Icon
                    className={cn('h-4 w-4 shrink-0', selected ? 'text-[var(--brand-fg)]' : 'text-muted-foreground')}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Active panel */}
          <div
            role="tabpanel"
            aria-labelledby={`guide-tab-${active}`}
            tabIndex={0}
            className="studio-card min-w-0 p-5 sm:p-8"
          >
            {active === 'quickstart' && (
              <div className="space-y-8">
                <GuideBlock
                  title="1. Install the package"
                  description="Works with React 18 and 19. Scoped CSS ships inside the bundle and auto-imports — no separate stylesheet step required."
                >
                  <CodeBlock
                    language="bash"
                    filename="terminal"
                    code={`npm install kalki-ui-toast
# or pnpm add kalki-ui-toast
# or yarn add kalki-ui-toast
# or bun add kalki-ui-toast`}
                  />
                </GuideBlock>

                <GuideBlock
                  title="2. Mount <Toaster /> once (Vite / CRA / Remix)"
                  description="Place Toaster near your root component. Call toast() from any component, API client, store, or utility module."
                >
                  <CodeBlock
                    language="tsx"
                    filename="src/App.tsx"
                    code={`import { Toaster, toast } from "kalki-ui-toast";

export function App() {
  return (
    <>
      <Router />
      <Toaster
        position="bottom-right"
        theme="system"
        richColors
        expand={false}
        showProgress
      />
    </>
  );
}

// Anywhere in your app — even outside React:
export function onSave() {
  toast.success("Changes saved");
}`}
                  />
                </GuideBlock>

                <GuideBlock
                  title="3. Next.js App Router"
                  description="kalki-ui-toast includes the 'use client' directive at the top of the bundle, so you can drop <Toaster /> directly inside app/layout.tsx."
                >
                  <CodeBlock
                    language="tsx"
                    filename="app/layout.tsx"
                    code={`import { Toaster } from "kalki-ui-toast";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}`}
                  />
                </GuideBlock>
              </div>
            )}

            {active === 'promises' && (
              <div className="space-y-8">
                <GuideBlock
                  title="Automatic promise lifecycle"
                  description="toast.promise() keeps the loading toast sticky even if options.duration is set, replaces the spinner automatically on settle, invokes finally(), and returns the original promise."
                >
                  <CodeBlock
                    language="tsx"
                    filename="saveProfile.ts"
                    code={`import { toast } from "kalki-ui-toast";

async function handleSave(payload: ProfileInput) {
  await toast.promise(
    () => api.updateProfile(payload),
    {
      loading: "Saving profile…",
      success: (res) => ({
        title: "Profile updated",
        description: \`Changes live for \${res.email}\`,
      }),
      error: (err) =>
        err instanceof Error ? err.message : "Could not save profile",
      finally: () => setIsSaving(false),
    },
    { duration: 4000 }
  );
}`}
                  />
                </GuideBlock>

                <GuideBlock
                  title="Manual loading → update transition"
                  description="When you update a toast created via toast.loading() to a result variant, the auto-injected spinner is cleared automatically and replaced by that variant's icon."
                >
                  <CodeBlock
                    language="tsx"
                    filename="upload.ts"
                    code={`const id = toast.loading("Uploading archive…", {
  description: "Do not close this tab.",
});

try {
  const file = await uploadZip();
  toast.update(id, {
    variant: "success",
    title: "Upload complete",
    description: \`\${file.name} processed.\`,
    duration: 4500,
  });
} catch {
  toast.update(id, {
    variant: "danger",
    title: "Upload failed",
    action: { label: "Retry", onClick: () => retry() },
    duration: 6000,
  });
}`}
                  />
                </GuideBlock>
              </div>
            )}

            {active === 'custom' && (
              <div className="space-y-8">
                <GuideBlock
                  title="Build arbitrary headless notification UIs"
                  description="toast.custom() skips default card chrome (unstyled: true by default) while keeping animations, swipe-to-dismiss, timers, pause-on-hover, keyboard Escape, and stack positioning intact."
                >
                  <CodeBlock
                    language="tsx"
                    filename="ChatToast.tsx"
                    code={`import { toast } from "kalki-ui-toast";

toast.custom(
  ({ id, visible, dismiss }) => (
    <div
      data-open={visible}
      className="flex items-center gap-3 rounded-xl border bg-white p-3.5 shadow-lg dark:bg-zinc-900"
    >
      <img src="/alex.png" alt="Alex" className="h-9 w-9 rounded-full" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Alex Kim</p>
        <p className="truncate text-xs text-zinc-500">
          Approved your pull request!
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs text-white"
      >
        Dismiss
      </button>
    </div>
  ),
  { position: "bottom-right", duration: 6000 }
);`}
                  />
                </GuideBlock>

                <GuideBlock
                  title="Unstyled mode globally"
                  description="Want total control with Tailwind CSS across every toast? Set unstyled on <Toaster /> or per toast."
                >
                  <CodeBlock
                    language="tsx"
                    filename="tailwind-toasts.tsx"
                    code={`<Toaster
  unstyled
  toastOptions={{
    className:
      "flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-md dark:border-zinc-800 dark:bg-zinc-950",
  }}
/>`}
                  />
                </GuideBlock>
              </div>
            )}

            {active === 'theming' && (
              <div className="space-y-8">
                <GuideBlock
                  title="Strictly scoped CSS under .kalki-ui-toast"
                  description="Library CSS never includes global resets or unprefixed utility classes. Override any --kut-* custom property inside .kalki-ui-toast to match your brand."
                >
                  <CodeBlock
                    language="css"
                    filename="globals.css"
                    code={`.kalki-ui-toast {
  --kut-width: 380px;
  --kut-radius: 12px;
  --kut-bg: #ffffff;
  --kut-fg: #0f172a;
  --kut-muted: #64748b;
  --kut-border: #e2e8f0;
  --kut-accent: #5b46f6;
  --kut-action-bg: #5b46f6;
  --kut-action-fg: #ffffff;
}

.kalki-ui-toast[data-theme="dark"] {
  --kut-bg: #0f172a;
  --kut-fg: #f8fafc;
  --kut-muted: #94a3b8;
  --kut-border: #1e293b;
  --kut-accent: #a5b4fc;
}`}
                  />
                </GuideBlock>

                <GuideBlock
                  title="Explicit CSS import fallback"
                  description="Styles import automatically via package sideEffects. If your bundler strips side-effect imports, import the stylesheet explicitly."
                >
                  <CodeBlock
                    language="tsx"
                    filename="main.tsx"
                    code={`import "kalki-ui-toast/style.css";`}
                  />
                </GuideBlock>
              </div>
            )}

            {active === 'a11y' && (
              <div className="space-y-6">
                <GuideBlock
                  title="Accessible by default"
                  description="Every interaction is designed for screen readers, keyboard navigation, touch devices, and reduced-motion preferences."
                >
                  <ul className="space-y-3 rounded-xl border border-border bg-muted/35 p-5 text-sm leading-relaxed text-muted-foreground">
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Consistent landmark:</strong> Renders <code className="font-mono text-xs">&lt;section role="region" aria-label="Notifications"&gt;</code> so assistive tech can always locate it.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Single announcement:</strong> Uses progressive <code className="font-mono text-xs">ariaNotify()</code> with a dedicated polite/assertive live-region fallback so visible text is announced once — never reading control labels or double-speaking.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Keyboard workflow:</strong> Press <code className="font-mono text-xs">Alt+T</code> (configurable via <code className="font-mono text-xs">hotkey</code>) to jump into notifications, <code className="font-mono text-xs">Tab</code> through controls, and <code className="font-mono text-xs">Escape</code> to dismiss.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Focus restoration:</strong> Manually dismissing a focused toast shifts focus to the next remaining toast or returns focus to the element you came from.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Smart timers:</strong> Auto-dismiss pauses during pointer hover, keyboard focus inside a toast, pointer drag, and browser window blur.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                      <span><strong className="text-foreground">Reduced motion &amp; Forced Colors:</strong> Motion opts in via <code className="font-mono text-xs">prefers-reduced-motion: no-preference</code> so toasts never risk getting stuck invisible. High-contrast borders and progress indicators adapt automatically under <code className="font-mono text-xs">forced-colors: active</code>.</span>
                    </li>
                  </ul>
                </GuideBlock>
              </div>
            )}

            {active === 'hook' && (
              <div className="space-y-8">
                <GuideBlock
                  title="Reactive queue & notification history"
                  description="useToast() subscribes via React's useSyncExternalStore for tear-free updates and exposes both active toasts and dismissal history (default cap: 50 entries)."
                >
                  <CodeBlock
                    language="tsx"
                    filename="NotificationBell.tsx"
                    code={`import { useToast } from "kalki-ui-toast";

export function NotificationBell() {
  const { toasts, history, clearHistory, dismissAll, isActive } = useToast();

  return (
    <div>
      <p>Active: {toasts.length} · History: {history.length}</p>
      <button onClick={() => dismissAll()}>Clear active</button>
      <button onClick={() => clearHistory()}>Clear history</button>
      <ul>
        {history.map((entry) => (
          <li key={entry.id}>
            {entry.title} — {isActive(entry.id) ? "active" : entry.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}`}
                  />
                </GuideBlock>
              </div>
            )}

            {active === 'migration' && (
              <div className="space-y-8">
                <GuideBlock
                  title="Backward compatible with legacy Provider API"
                  description="Existing apps using <ToastProvider>, <ToastContainer>, addToast({ message, autoClose }), and removeToast() continue to work unchanged."
                >
                  <CodeBlock
                    language="tsx"
                    filename="migration.tsx"
                    code={`// Still supported (legacy)
import { ToastProvider, ToastContainer, useToast } from "kalki-ui-toast";

<ToastProvider position="top-right">
  <App />
  <ToastContainer />
</ToastProvider>

// Recommended in v1.3+
import { Toaster, toast } from "kalki-ui-toast";

<Toaster position="top-right" richColors expand={false} />
toast.success("Saved!");`}
                  />
                </GuideBlock>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
