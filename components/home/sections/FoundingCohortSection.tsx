import { ActionLink } from '@/components/ui/ActionLink';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { LeadParagraph, SectionHeading } from '@/components/ui/Typography';
import { homeContent } from '@/content/home';

export function FoundingCohortSection() {
  const { foundingCohort } = homeContent;

  return (
    <SectionContainer variant="cta">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #3f3f46 0%, transparent 60%)' }}
        aria-hidden
      />

      <div className="max-w-4xl mx-auto text-center relative z-10 border border-zinc-800 p-10 md:p-16 bg-black">
        <div className="inline-flex items-center gap-2 bg-black border border-zinc-800 rounded-full px-4 py-1 w-max mb-8 mx-auto shadow-xl">
          <span className="w-2 h-2 rounded-full bg-zinc-100 animate-pulse" aria-hidden />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
            {foundingCohort.badge}
          </span>
        </div>

        <SectionHeading as="h3" headline={foundingCohort.headline} className="mb-8" />

        <LeadParagraph variant="muted" className="max-w-2xl mx-auto mb-12">
          {foundingCohort.description}
        </LeadParagraph>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {foundingCohort.actions.map((action) => (
            <ActionLink
              key={action.href}
              label={action.label}
              href={action.href}
              variant={action.variant === 'primary' ? 'ctaPrimary' : 'ctaOutline'}
            />
          ))}
        </div>

        <p className="font-serif italic text-sm text-zinc-600 mt-8">{foundingCohort.footnote}</p>
      </div>
    </SectionContainer>
  );
}
