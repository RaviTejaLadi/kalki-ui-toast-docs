import { useState } from 'react';
import { ArrowRight, Bell, Check, Copy, Terminal } from 'lucide-react';
import { toast } from 'kalki-ui-toast';

const installCommand = 'npm install kalki-ui-toast';

const previews = [
  { title: 'Success', label: 'Save changes', run: () => toast.success('Changes saved') },
  { title: 'Information', label: 'Show update', run: () => toast.info('An update is available') },
  {
    title: 'Action',
    label: 'Confirm order',
    run: () =>
      toast.success('Order confirmed', {
        description: 'Your order #12345 has been placed successfully.',
        action: { label: 'View', onClick: () => toast.info('Opening order #12345') },
      }),
  },
];

export default function HeroSection() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Select the command to copy it.');
    }
  }

  return (
    <section className="docs-width pb-10 sm:pb-14">
      <div className="grid items-end gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:py-20">
        <div>
          <h1 className="docs-display">Kalki UI Toast</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Theme-aware toast notifications for React. Mount the toaster once and show notifications from anywhere in
            your app.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#docs" className="docs-action docs-action-primary">
              Get started <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#examples" className="docs-action docs-action-secondary">
              Browse examples
            </a>
          </div>
        </div>

        <div>
          <div className="flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-card pl-3 pr-1">
            <Terminal size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <code className="select-all text-xs sm:text-sm">{installCommand}</code>
            <button
              type="button"
              onClick={copyInstallCommand}
              aria-label="Copy install command"
              className="docs-icon shrink-0"
            >
              {copyStatus === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
          <span className="sr-only" role="status">
            {copyStatus}
          </span>
        </div>
      </div>

      <div className="docs-demo overflow-hidden rounded-xl border border-border">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-3 sm:px-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Bell size={17} className="text-[var(--docs-accent)]" aria-hidden="true" />
            Toast playground
          </h2>
          <a className="docs-link text-sm font-medium" href="#customize">
            Explore variants
          </a>
        </div>
        <div className="docs-demo-stage grid gap-3 p-4 sm:p-6 md:grid-cols-3">
          {previews.map(({ title, label, run }) => (
            <article key={title} className="docs-preview-card">
              <h3 className="text-[13px] font-semibold">{title}</h3>
              <div className="flex flex-1 items-center">
                <button type="button" onClick={run} className="docs-action docs-action-secondary">
                  {label}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
