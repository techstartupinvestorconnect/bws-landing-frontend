import type { NumberedInsight } from '@/types/content';

interface NumberedInsightCardProps {
  insight: NumberedInsight;
}

export function NumberedInsightCard({ insight }: NumberedInsightCardProps) {
  return (
    <article className="bg-black border border-zinc-800 p-8 flex flex-col hover:border-zinc-700 transition-colors">
      <span className="text-3xl font-serif italic text-zinc-600 mb-6">{insight.num}.</span>
      <h4 className="text-lg font-medium text-zinc-200 mb-4 leading-tight">{insight.title}</h4>
      <p className="text-sm text-zinc-500 leading-relaxed max-w-[280px]">{insight.text}</p>
    </article>
  );
}

interface NumberedInsightGridProps {
  insights: readonly NumberedInsight[];
}

export function NumberedInsightGrid({ insights }: NumberedInsightGridProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {insights.map((insight) => (
        <NumberedInsightCard key={insight.id} insight={insight} />
      ))}
    </div>
  );
}
