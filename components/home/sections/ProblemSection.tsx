import { FeatureCard } from '@/components/ui/FeatureCard';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RichText, SectionHeading } from '@/components/ui/Typography';
import { homeContent } from '@/content/home';

export function ProblemSection() {
  const { problem } = homeContent;

  return (
    <SectionContainer variant="bordered">
      <div className="flex flex-col max-w-3xl mb-20">
        <SectionLabel>{problem.label}</SectionLabel>
        <SectionHeading headline={problem.headline} className="mb-8" />
        {problem.description && <RichText content={problem.description} />}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {problem.cards.map((card) => (
          <FeatureCard key={card.id} card={card} />
        ))}
      </div>
    </SectionContainer>
  );
}
