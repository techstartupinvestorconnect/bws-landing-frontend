import { PageCtaPanel } from '@/components/ui/PageCtaPanel';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { investContent } from '@/content/invest';

export function InvestCtaSection() {
  return (
    <SectionContainer spacing="default">
      <PageCtaPanel content={investContent.cta} />
    </SectionContainer>
  );
}
