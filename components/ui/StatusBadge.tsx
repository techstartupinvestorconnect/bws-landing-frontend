import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  label: string;
  className?: string;
}

export function StatusBadge({ label, className }: StatusBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 bg-zinc-900/50 border border-zinc-700 rounded-full px-4 py-1.5 w-max',
        className,
      )}
    >
      <span className="w-2 h-2 rounded-full bg-zinc-100 animate-pulse" aria-hidden />
      <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">{label}</span>
    </div>
  );
}
