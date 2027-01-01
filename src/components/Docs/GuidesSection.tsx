import type { ReactNode } from 'react';
import {
  Accessibility,
  ArrowRightLeft,
  Code2,
  Loader,
  Package,
  Palette,
  Sparkles,
} from 'lucide-react';
import { Card, Code, Kbd, SectionHeader, Tab, Tabs } from 'kalki-ui';
import { CodeBlock } from '@/components/ui/CodeBlock';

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
  return (
    <section id="guides" className="band-subtle scroll-mt-16 py-16 sm:py-20">
      <div className="site-container relative">
        <SectionHeader variant="transparent" size="lg" className="mb-10 max-w-2xl p-0">
          <SectionHeader.Title className="section-title">
            Built for real-world React apps
          </SectionHeader.Title>
          <SectionHeader.SubTitle className="mt-2 text-base text-muted-foreground">
            Copy-paste workflows covering Vite, Next.js App Router, async mutations, headless JSX, scoped theming, and WCAG accessibility.
          </SectionHeader.SubTitle>
        </SectionHeader>

        <Card className="p-4 sm:p-6">
          <Tabs size="md" aria-label="Documentation guides">
            <Tab label="Quick Start" value="quickstart" leftIcon={<Package className="h-4 w-4" />}>
              <div className="space-y-8 pt-4">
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
            </Tab>

            <Tab label="Promises" value="promises" leftIcon={<Loader className="h-4 w-4" />}>
              <div className="space-y-8 pt-4">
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
            </Tab>

            <Tab label="Custom JSX" value="custom" leftIcon={<Sparkles className="h-4 w-4" />}>
              <div className="space-y-8 pt-4">
                <GuideBlock
                  title="Build arbitrary headless notification UIs"
                  description="toast.custom() skips default card chrome (unstyled: true by default) while keeping animations, swipe-to-dismiss, timers, pause-on-hover, keyboard Escape, and stack positioning intact."
                >
                  <CodeBlock
                    language="tsx"
                    filename="ChatToast.tsx"
                    code={`import { Card, Button } from "kalki-ui";
import { toast } from "kalki-ui-toast";

toast.custom(
  ({ visible, dismiss }) => (
    <Card data-open={visible} className="flex items-center gap-3 p-3.5 shadow-lg">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Alex Kim</p>
        <p className="truncate text-xs text-muted-foreground">
          Approved your pull request!
        </p>
      </div>
      <Button size="xs" variant="primary" onClick={dismiss}>
        Dismiss
      </Button>
    </Card>
  ),
  { position: "bottom-right", duration: 6000 }
);`}
                  />
                </GuideBlock>
              </div>
            </Tab>

            <Tab label="Theming" value="theming" leftIcon={<Palette className="h-4 w-4" />}>
              <div className="space-y-8 pt-4">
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
                  description="If your bundler strips side-effect imports, import the stylesheet explicitly."
                >
                  <CodeBlock language="tsx" filename="main.tsx" code={`import "kalki-ui-toast/style.css";`} />
                </GuideBlock>
              </div>
            </Tab>

            <Tab label="Accessibility" value="a11y" leftIcon={<Accessibility className="h-4 w-4" />}>
              <div className="pt-4">
                <ul className="space-y-3 rounded-xl border border-border bg-muted/35 p-5 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                    <span><strong className="text-foreground">Consistent landmark:</strong> Renders <Code>role=&quot;region&quot; aria-label=&quot;Notifications&quot;</Code> so assistive tech can always locate it.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                    <span><strong className="text-foreground">Single announcement:</strong> Progressive <Code>ariaNotify()</Code> with a single-channel live-region fallback announces visible text once.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                    <span><strong className="text-foreground">Keyboard workflow:</strong> Press <Kbd size="xs">Alt</Kbd> + <Kbd size="xs">T</Kbd> to focus notifications, <Kbd size="xs">Tab</Kbd> through controls, and <Kbd size="xs">Escape</Kbd> to dismiss.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                    <span><strong className="text-foreground">Focus restoration &amp; smart pause:</strong> Auto-dismiss pauses on hover, keyboard focus, drag, and window blur. Dismissing a focused toast restores prior focus.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                    <span><strong className="text-foreground">Reduced motion &amp; Forced Colors:</strong> Motion opts in via <Code>prefers-reduced-motion: no-preference</Code> and adapts under <Code>forced-colors: active</Code>.</span>
                  </li>
                </ul>
              </div>
            </Tab>

            <Tab label="Hook & History" value="hook" leftIcon={<Code2 className="h-4 w-4" />}>
              <div className="pt-4">
                <GuideBlock
                  title="Reactive queue & notification history"
                  description="useToast() subscribes via React's useSyncExternalStore and exposes both active toasts and dismissal history."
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
            </Tab>

            <Tab label="Migration" value="migration" leftIcon={<ArrowRightLeft className="h-4 w-4" />}>
              <div className="pt-4">
                <GuideBlock
                  title="Backward compatible with legacy Provider API"
                  description="Existing apps using ToastProvider, ToastContainer, addToast({ message, autoClose }), and removeToast() continue to work unchanged."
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
            </Tab>
          </Tabs>
        </Card>
      </div>
    </section>
  );
}
