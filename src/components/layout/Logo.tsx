export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#6d58ff] to-[#4338ca] text-white shadow-sm shadow-[#5b46f6]/30 ring-1 ring-inset ring-white/25"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
          <rect x="3" y="4.5" width="18" height="5.5" rx="2.2" fill="currentColor" opacity="0.96" />
          <rect x="5" y="11.8" width="14" height="4.2" rx="1.8" fill="currentColor" opacity="0.6" />
          <rect x="7.5" y="17.5" width="9" height="2.8" rx="1.4" fill="currentColor" opacity="0.34" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5 font-semibold tracking-[-0.03em] text-foreground">
        <span className="text-[15px]">Kalki UI</span>
        <span className="text-[15px] font-medium text-muted-foreground">Toast</span>
      </span>
    </span>
  );
}
