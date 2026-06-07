import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { StatGrid } from '@/components/ui/StatBlock';
import { RichText, SectionHeading } from '@/components/ui/Typography';
import { TYPOGRAPHY } from '@/config/typography';
import { homeContent } from '@/content/home';

export function PricingModelSection() {
  const { pricing } = homeContent;

  return (
    <SectionContainer variant="light" innerClassName="flex flex-col items-center text-center">
      <SectionLabel centered dividerClassName="bg-zinc-300">
        {pricing.label}
      </SectionLabel>

      <SectionHeading
        headline={pricing.headline}
        className="text-black mb-8"
        emphasisClassName={TYPOGRAPHY.emphasisOnLight}
      />

      {pricing.description && (
        <RichText
          content={pricing.description}
          className="max-w-2xl mb-20"
          paragraphClassName={TYPOGRAPHY.bodyLeadOnLight}
        />
      )}

      <StatGrid stats={pricing.stats} />
    </SectionContainer>
  );
}
