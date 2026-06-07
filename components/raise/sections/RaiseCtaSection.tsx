import { PageCtaPanel } from '@/components/ui/PageCtaPanel';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { raiseContent } from '@/content/raise';

export function RaiseCtaSection() {
  return (
    <SectionContainer spacing="default">
      <PageCtaPanel content={raiseContent.cta} />
    </SectionContainer>
  );
}
