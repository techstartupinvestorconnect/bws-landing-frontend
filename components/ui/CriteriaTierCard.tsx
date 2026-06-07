import { ArrowRight } from 'lucide-react';
import type { CriteriaTier } from '@/types/content';
import { cn } from '@/lib/utils';

interface CriteriaTierCardProps {
  tier: CriteriaTier;
}

export function CriteriaTierCard({ tier }: CriteriaTierCardProps) {
  return (
    <article className="bg-black border border-zinc-800 p-8 hover:border-zinc-700 transition-colors">
      <h4 className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-6">
        {tier.title}
      </h4>
      <ul className="space-y-4">
        {tier.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm text-zinc-500">
            <ArrowRight className="w-4 h-4 shrink-0 text-zinc-700 mt-0.5" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

interface CriteriaTierGridProps {
  tiers: readonly CriteriaTier[];
  columns?: 2 | 3;
  className?: string;
}

export function CriteriaTierGrid({ tiers, columns = 3, className }: CriteriaTierGridProps) {
  return (
    <div
      className={cn(
        'grid gap-6 max-w-5xl mx-auto',
        columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3',
        className,
      )}
    >
      {tiers.map((tier) => (
        <CriteriaTierCard key={tier.id} tier={tier} />
      ))}
    </div>
  );
}
