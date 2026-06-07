import { PageCtaPanel } from '@/components/ui/PageCtaPanel';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { exitContent } from '@/content/exit';

export function ExitCtaSection() {
  return (
    <SectionContainer spacing="default">
      <PageCtaPanel content={exitContent.cta} />
    </SectionContainer>
  );
}
