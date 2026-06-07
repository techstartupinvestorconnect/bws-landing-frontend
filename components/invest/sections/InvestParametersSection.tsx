import { CriteriaTierGrid } from '@/components/ui/CriteriaTierCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LeadParagraph, SectionHeading } from '@/components/ui/Typography';
import { investContent } from '@/content/invest';

export function InvestParametersSection() {
  const { parameters } = investContent;

  return (
    <SectionContainer variant="panel">
      <div className="flex flex-col items-center text-center mb-16">
        <SectionLabel centered>{parameters.label}</SectionLabel>
        <SectionHeading headline={parameters.headline} className="max-w-2xl mb-8" />
        <LeadParagraph className="max-w-2xl">{parameters.description}</LeadParagraph>
      </div>
      <CriteriaTierGrid tiers={parameters.tiers} columns={2} />
    </SectionContainer>
  );
}
