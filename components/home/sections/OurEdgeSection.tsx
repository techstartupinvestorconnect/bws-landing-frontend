import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TYPOGRAPHY } from '@/config/typography';
import { homeContent } from '@/content/home';

export function OurEdgeSection() {
  const { edge } = homeContent;

  return (
    <SectionContainer variant="bordered">
      <SectionLabel className="mb-16">{edge.label}</SectionLabel>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-start">
        <blockquote className={TYPOGRAPHY.quote}>
          &ldquo;{edge.quote}&rdquo;
        </blockquote>

        <div className="space-y-16">
          {edge.items.map((item) => (
            <article key={item.id}>
              <div className="inline-flex items-center justify-center w-auto px-2 py-1 bg-zinc-900 border border-zinc-700 rounded text-[10px] font-mono tracking-widest text-zinc-400 mb-4 uppercase">
                {item.badge}
              </div>
              <h4 className="text-lg font-medium text-zinc-200 mb-3 tracking-tight">{item.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
