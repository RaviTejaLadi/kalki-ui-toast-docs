import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'brand' | 'neutral' | 'emerald' | 'amber' | 'rose' | 'sky';

const tones: Record<Tone, string> = {
  brand: 'bg-[var(--brand-soft)] text-[var(--brand-fg)] border-[var(--brand-border)]',
  neutral: 'bg-muted text-muted-foreground border-border',
  emerald: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-300',
  amber: 'bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-300',
  rose: 'bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-300',
  sky: 'bg-sky-500/10 text-sky-700 border-sky-500/20 dark:text-sky-300',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
