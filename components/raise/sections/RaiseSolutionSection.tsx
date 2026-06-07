import { SideFeatureList } from '@/components/ui/SideFeatureList';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LeadParagraph, SectionHeading } from '@/components/ui/Typography';
import { raiseContent } from '@/content/raise';

export function RaiseSolutionSection() {
  const { solution } = raiseContent;

  return (
    <SectionContainer>
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
        <div>
          <SectionLabel>{solution.label}</SectionLabel>
          <SectionHeading headline={solution.headline} className="mb-8" />
          <LeadParagraph>{solution.description}</LeadParagraph>
        </div>
        <SideFeatureList features={solution.features} />
      </div>
    </SectionContainer>
  );
}
