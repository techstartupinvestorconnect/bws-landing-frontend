import type { StatItem } from '@/types/content';
import { cn } from '@/lib/utils';

interface StatBlockProps {
  stat: StatItem;
}

export function StatBlock({ stat }: StatBlockProps) {
  return (
    <div className="px-6 py-4 md:py-0 text-center">
      <div className="text-5xl font-light tracking-tighter text-zinc-900 mb-4">
        {stat.value}
        {stat.valueSuffix && (
          <span className={cn(stat.valueSuffixClassName)}>{stat.valueSuffix}</span>
        )}
      </div>
      <div className="text-xs uppercase tracking-widest font-bold text-zinc-500">{stat.label}</div>
    </div>
  );
}

interface StatGridProps {
  stats: readonly StatItem[];
}

export function StatGrid({ stats }: StatGridProps) {
  return (
    <div className="grid md:grid-cols-3 gap-12 w-full max-w-4xl mx-auto divide-y md:divide-y-0 md:divide-x divide-zinc-300">
      {stats.map((stat) => (
        <StatBlock key={stat.id} stat={stat} />
      ))}
    </div>
  );
}
