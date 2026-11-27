import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeaderProps = {
  title: string;
  description: ReactNode;
  className?: string;
};

const SectionHeader = ({ title, description, className }: SectionHeaderProps) => {
  return (
    <div className={cn('mb-6 max-w-2xl', className)}>
      <h2 className="docs-page-title">{title}</h2>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
};

export default SectionHeader;
