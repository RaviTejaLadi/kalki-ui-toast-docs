import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'danger' | 'warning' | 'info' | 'soft';
type Size = 'xs' | 'sm' | 'md' | 'icon';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--brand)] text-white shadow-sm shadow-[var(--brand)]/25 hover:bg-[var(--brand-hover)] border border-transparent',
  secondary:
    'bg-foreground text-background hover:opacity-90 border border-transparent',
  outline:
    'bg-card text-foreground border border-border hover:bg-muted hover:border-foreground/20',
  ghost:
    'bg-transparent text-muted-foreground border border-transparent hover:bg-muted hover:text-foreground',
  soft:
    'bg-[var(--brand-soft)] text-[var(--brand-fg)] border border-[var(--brand-border)] hover:opacity-90',
  success:
    'bg-emerald-600 text-white border border-transparent hover:bg-emerald-700',
  danger:
    'bg-rose-600 text-white border border-transparent hover:bg-rose-700',
  warning:
    'bg-amber-500 text-zinc-950 border border-transparent hover:bg-amber-400',
  info:
    'bg-sky-600 text-white border border-transparent hover:bg-sky-700',
};

const sizeClasses: Record<Size, string> = {
  xs: 'min-h-[1.85rem] px-2.5 text-xs rounded-lg gap-1.5',
  sm: 'min-h-[2.2rem] px-3.5 text-[13px] rounded-lg gap-1.5',
  md: 'min-h-[2.6rem] px-4.5 px-5 text-sm rounded-xl gap-2',
  icon: 'min-w-[2.25rem] min-h-[2.25rem] p-0 rounded-lg justify-center',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'outline', size = 'sm', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center font-medium leading-none transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
);

Button.displayName = 'Button';
