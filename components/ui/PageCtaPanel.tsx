import { ActionLink } from '@/components/ui/ActionLink';
import { SectionHeading, LeadParagraph } from '@/components/ui/Typography';
import { TYPOGRAPHY } from '@/config/typography';
import type { PageCtaContent } from '@/types/content';
import { cn } from '@/lib/utils';

interface PageCtaPanelProps {
  content: PageCtaContent;
  className?: string;
}

export function PageCtaPanel({ content, className }: PageCtaPanelProps) {
  return (
    <div
      className={cn(
        'max-w-4xl mx-auto text-center border border-zinc-800 p-10 md:p-16 bg-black',
        className,
      )}
    >
      <SectionHeading headline={content.headline} className="mb-6" />
      <LeadParagraph variant="muted" className="mb-10">
        {content.description}
      </LeadParagraph>
      <ActionLink
        label={content.cta.label}
        href={content.cta.href}
        variant="ctaPrimary"
        className="inline-flex mb-8"
      />
      <p className="text-[10px] text-zinc-600 uppercase tracking-widest mt-4">{content.footnote}</p>
    </div>
  );
}

interface DualLeadParagraphsProps {
  primary: string;
  secondary: string;
  className?: string;
}

export function DualLeadParagraphs({ primary, secondary, className }: DualLeadParagraphsProps) {
  return (
    <div className={className}>
      <p className={cn(TYPOGRAPHY.bodyLead, 'mb-6')}>{primary}</p>
      <p className={TYPOGRAPHY.bodyLeadStrong}>{secondary}</p>
    </div>
  );
}
