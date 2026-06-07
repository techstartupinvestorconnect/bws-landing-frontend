import type { SideFeature } from '@/types/content';

interface SideFeatureListProps {
  features: readonly SideFeature[];
}

export function SideFeatureList({ features }: SideFeatureListProps) {
  return (
    <div className="space-y-12">
      {features.map((feature) => (
        <article key={feature.id} className="border-l border-zinc-800 pl-6 lg:pl-10 relative">
          <div className="absolute top-0 left-[-1px] w-0.5 h-8 bg-zinc-500" aria-hidden />
          <h4 className="text-xl text-zinc-200 font-medium mb-3">{feature.title}</h4>
          <p className="text-zinc-500 text-sm leading-relaxed">{feature.text}</p>
        </article>
      ))}
    </div>
  );
}
