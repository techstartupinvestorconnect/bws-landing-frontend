import { CriteriaTierGrid } from '@/components/ui/CriteriaTierCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LeadParagraph, SectionHeading } from '@/components/ui/Typography';
import { raiseContent } from '@/content/raise';

export function RaiseQualifyingSection() {
  const { qualifying } = raiseContent;

  return (
    <SectionContainer variant="muted">
      <div className="flex flex-col items-center text-center mb-16">
        <SectionLabel centered>{qualifying.label}</SectionLabel>
        <SectionHeading headline={qualifying.headline} className="max-w-2xl mb-8" />
        <LeadParagraph className="max-w-2xl">{qualifying.description}</LeadParagraph>
      </div>
      <CriteriaTierGrid tiers={qualifying.tiers} />
      <p className="text-center font-serif italic text-zinc-400">{qualifying.footnote}</p>
    </SectionContainer>
  );
}
