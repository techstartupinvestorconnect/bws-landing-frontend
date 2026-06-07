import HeroApplicationForm from '@/components/home/ApplicationForm';
import { ActionLink } from '@/components/ui/ActionLink';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DisplayHeading, LeadParagraph } from '@/components/ui/Typography';
import { TYPOGRAPHY } from '@/config/typography';
import { homeContent } from '@/content/home';

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <SectionContainer spacing="hero">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="flex flex-col">
          <StatusBadge label={hero.badge} className="mb-6" />

          <DisplayHeading as="h1" headline={hero.headline} className="mb-8" />

          <LeadParagraph className="max-w-xl mb-12">
            {hero.description}
            <br />
            <br />
            <span className={TYPOGRAPHY.bodyLeadStrong}>{hero.descriptionHighlight}</span>
          </LeadParagraph>

          <div className="flex flex-wrap gap-4 mb-8">
            {hero.actions.map((action) => (
              <ActionLink key={action.href} label={action.label} href={action.href} variant="hero" />
            ))}
          </div>

          <p className="text-xs text-zinc-600 uppercase tracking-widest leading-relaxed">
            {hero.footnote}
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-1 bg-gradient-to-br from-zinc-800/50 to-transparent rounded-[20px] blur-xl opacity-20 pointer-events-none"
            aria-hidden
          />
          <HeroApplicationForm />
        </div>
      </div>
    </SectionContainer>
  );
}
