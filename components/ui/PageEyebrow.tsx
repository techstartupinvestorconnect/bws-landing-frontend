import { cn } from '@/lib/utils';

interface PageEyebrowProps {
  label: string;
  className?: string;
}

export function PageEyebrow({ label, className }: PageEyebrowProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 bg-zinc-900/50 border border-zinc-800/60 rounded-full px-4 py-1.5 w-max mb-8',
        className,
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" aria-hidden />
      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-300">{label}</span>
    </div>
  );
}
