import { Package, PanelTop, Sparkles } from 'lucide-react';
import { SyntaxHighlighter } from '../SyntaxHighLighter';
import SectionHeader from '../ui/SectionHeader';

const ToastInstallationCard = () => {
  const steps = [
    {
      title: 'Install package',
      description: 'Add the package with npm.',
      code: `npm i kalki-ui-toast`,
      language: 'jsx' as const,
      icon: Package,
    },
    {
      title: 'Add Toaster',
      description: 'Mount once at the root of your app.',
      code: `<Toaster position="top-right" />`,
      language: 'jsx' as const,
      icon: PanelTop,
    },
    {
      title: 'Start toasting',
      description: 'Call it from any file, no provider needed.',
      code: `toast.success("Saved")`,
      language: 'js' as const,
      icon: Sparkles,
    },
  ];

  return (
    <section id="quick-start" className="docs-width pb-10 sm:pb-14">
      <SectionHeader
        title="Three steps to notifications"
        description="Install, mount the toaster, and show a toast from anywhere."
      />

      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <article key={step.title} className="docs-preview-card h-full min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--docs-wash)] text-[var(--docs-accent)]">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold tracking-tight text-foreground">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              <div className="mt-auto w-full">
                <SyntaxHighlighter code={step.code} language={step.language} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ToastInstallationCard;
