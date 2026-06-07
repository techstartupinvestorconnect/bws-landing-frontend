import { SectionContainer } from '@/components/ui/SectionContainer';
import { DisplayHeading, LeadParagraph } from '@/components/ui/Typography';
import { applyContent } from '@/content/apply';

export function ApplyHeroSection() {
  const { hero } = applyContent;

  return (
    <SectionContainer spacing="pageHero" className="mb-16 text-center">
      <DisplayHeading as="h1" headline={hero.headline} className="mb-6" />
      <LeadParagraph variant="muted" className="max-w-lg mx-auto">
        {hero.description}
      </LeadParagraph>
    </SectionContainer>
  );
}
