import { DualLeadParagraphs } from '@/components/ui/PageCtaPanel';
import { NumberedInsightGrid } from '@/components/ui/NumberedInsightCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/Typography';
import { exitContent } from '@/content/exit';

export function ExitProblemSection() {
  const { problem } = exitContent;

  return (
    <SectionContainer variant="bordered">
      <div className="flex flex-col max-w-3xl mb-16">
        <SectionLabel>{problem.label}</SectionLabel>
        <SectionHeading headline={problem.headline} className="mb-8" />
        <DualLeadParagraphs
          primary={problem.paragraphs.primary}
          secondary={problem.paragraphs.secondary}
        />
      </div>
      <NumberedInsightGrid insights={problem.insights} />
    </SectionContainer>
  );
}
