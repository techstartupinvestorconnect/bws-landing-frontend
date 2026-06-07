import { ActionLink } from '@/components/ui/ActionLink';
import { BulletList } from '@/components/ui/BulletList';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/Typography';
import { homeContent } from '@/content/home';

export function WhoThisIsForSection() {
  const { audience } = homeContent;

  return (
    <SectionContainer>
      <div className="flex flex-col items-center text-center mb-16 md:mb-24">
        <SectionLabel centered>{audience.label}</SectionLabel>
        <SectionHeading headline={audience.headline} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        {audience.cards.map((card) => (
          <article
            key={card.id}
            className="border border-zinc-800 p-8 md:p-12 flex flex-col items-start h-full relative overflow-hidden group hover:border-zinc-700 transition-colors bg-black"
          >
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-8">
              {card.eyebrow}
            </h4>
            <h5 className="text-3xl font-serif italic text-zinc-200 mb-6">{card.headline}</h5>
            <p className="text-zinc-400 text-sm leading-relaxed mb-10 flex-1">{card.description}</p>

            <BulletList
              items={card.bullets}
              size="md"
              tone={card.variant === 'secondary' ? 'default' : 'muted'}
              className="mb-12 w-full"
            />

            <ActionLink
              label={card.cta.label}
              href={card.cta.href}
              variant={card.variant === 'primary' ? 'primary' : 'secondary'}
            />
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
