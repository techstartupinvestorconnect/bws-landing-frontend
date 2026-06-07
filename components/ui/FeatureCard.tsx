import type { BulletCard } from '@/types/content';
import { BulletList } from '@/components/ui/BulletList';
import { cn } from '@/lib/utils';

function CardMarker() {
  return (
    <div className="w-4 h-4 border border-zinc-600 flex items-center justify-center mb-8">
      <div className="w-1.5 h-1.5 bg-zinc-100" />
    </div>
  );
}

interface FeatureCardProps {
  card: BulletCard;
}

export function FeatureCard({ card }: FeatureCardProps) {
  return (
    <article
      className={cn(
        'border border-zinc-800 p-10 flex flex-col hover:border-zinc-700 transition-colors bg-black relative isolate',
        card.featured && 'md:pt-10',
      )}
    >
      {card.featured && (
        <div className="absolute inset-x-0 top-0 h-px bg-zinc-700/50" aria-hidden />
      )}
      <CardMarker />
      <h4 className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-4">
        {card.eyebrow}
      </h4>
      <p className="font-serif italic text-2xl text-zinc-200 mb-6 leading-snug">{card.headline}</p>
      <p className="text-sm text-zinc-400 leading-relaxed mb-8 flex-1">{card.description}</p>
      <BulletList items={card.bullets} />
    </article>
  );
}
