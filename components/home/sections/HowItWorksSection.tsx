import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LeadParagraph, SectionHeading } from '@/components/ui/Typography';
import { homeContent } from '@/content/home';

export function HowItWorksSection() {
  const { howItWorks } = homeContent;

  return (
    <SectionContainer>
      <SectionLabel>{howItWorks.label}</SectionLabel>

      <div className="grid lg:grid-cols-2 gap-16 mb-24">
        <SectionHeading headline={howItWorks.headline} />
        {howItWorks.description && (
          <LeadParagraph className="max-w-lg mt-2">{howItWorks.description}</LeadParagraph>
        )}
      </div>

      <ProcessSteps steps={howItWorks.steps} />
    </SectionContainer>
  );
}
