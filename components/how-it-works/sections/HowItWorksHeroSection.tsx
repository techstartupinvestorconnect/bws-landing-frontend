import { PageEyebrow } from '@/components/ui/PageEyebrow';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { DisplayHeading, LeadParagraph } from '@/components/ui/Typography';
import { howItWorksContent } from '@/content/how-it-works';

export function HowItWorksHeroSection() {
  const { hero } = howItWorksContent;

  return (
    <SectionContainer spacing="pageHero" className="mb-24 md:mb-32 text-center">
      <PageEyebrow label={hero.eyebrow} className="mx-auto" />
      <DisplayHeading as="h1" headline={hero.headline} className="mb-8" />
      <LeadParagraph className="max-w-2xl mx-auto">{hero.description}</LeadParagraph>
    </SectionContainer>
  );
}
