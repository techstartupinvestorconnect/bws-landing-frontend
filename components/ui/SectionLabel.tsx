import { cn } from '@/lib/utils';

interface SectionLabelProps {
  children: React.ReactNode;
  centered?: boolean;
  dividerClassName?: string;
  className?: string;
}

export function SectionLabel({
  children,
  centered = false,
  dividerClassName = 'bg-zinc-700',
  className,
}: SectionLabelProps) {
  return (
    <h2
      className={cn(
        'text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-500 mb-6 flex items-center gap-4',
        centered && 'justify-center',
        className,
      )}
    >
      <span className={cn('w-8 h-px', dividerClassName)} />
      {children}
      {centered && <span className={cn('w-8 h-px', dividerClassName)} />}
    </h2>
  );
}
