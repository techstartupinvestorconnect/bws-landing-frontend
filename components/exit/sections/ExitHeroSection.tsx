import { ActionLink } from '@/components/ui/ActionLink';
import { PageEyebrow } from '@/components/ui/PageEyebrow';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { DisplayHeading, LeadParagraph } from '@/components/ui/Typography';
import { exitContent } from '@/content/exit';

export function ExitHeroSection() {
  const { hero } = exitContent;

  return (
    <SectionContainer spacing="pageHero" className="mb-24 md:mb-32">
      <PageEyebrow label={hero.eyebrow} />
      <DisplayHeading as="h1" headline={hero.headline} className="mb-8 max-w-4xl" />
      <LeadParagraph className="max-w-3xl mb-12">{hero.description}</LeadParagraph>
      <ActionLink
        label={hero.cta.label}
        href={hero.cta.href}
        variant="ctaPrimary"
        className="inline-flex mb-4"
      />
      <p className="text-[10px] text-zinc-600 uppercase tracking-widest">{hero.footnote}</p>
    </SectionContainer>
  );
}
