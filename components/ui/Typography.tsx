import type { EmphasisHeadline } from '@/types/content';
import { TYPOGRAPHY } from '@/config/typography';
import { cn } from '@/lib/utils';

interface EmphasisHeadingProps {
  headline: EmphasisHeadline | string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  emphasisClassName?: string;
}

export function EmphasisHeading({
  headline,
  as: Tag = 'h3',
  className,
  emphasisClassName = TYPOGRAPHY.emphasis,
}: EmphasisHeadingProps) {
  if (typeof headline === 'string') {
    return <Tag className={className}>{headline}</Tag>;
  }

  const { beforeEmphasis, emphasis, afterEmphasis, lineBreakBeforeEmphasis, lineBreakAfterEmphasis } =
    headline;

  return (
    <Tag className={className}>
      {beforeEmphasis}
      {lineBreakBeforeEmphasis && <br />}
      {!lineBreakBeforeEmphasis && beforeEmphasis && emphasis && ' '}
      <span className={emphasisClassName}>{emphasis}</span>
      {lineBreakAfterEmphasis && <br />}
      {!lineBreakAfterEmphasis && afterEmphasis && ' '}
      {afterEmphasis}
    </Tag>
  );
}

export function DisplayHeading({
  className,
  emphasisClassName,
  ...props
}: EmphasisHeadingProps) {
  return (
    <EmphasisHeading
      className={cn(TYPOGRAPHY.displayHeading, className)}
      emphasisClassName={cn(TYPOGRAPHY.emphasis, emphasisClassName)}
      {...props}
    />
  );
}

export function SectionHeading({
  className,
  emphasisClassName,
  ...props
}: EmphasisHeadingProps) {
  return (
    <EmphasisHeading
      className={cn(TYPOGRAPHY.sectionHeading, className)}
      emphasisClassName={cn(TYPOGRAPHY.emphasis, emphasisClassName)}
      {...props}
    />
  );
}

type LeadParagraphVariant = 'default' | 'strong' | 'muted' | 'onLight';

const leadParagraphVariants: Record<LeadParagraphVariant, string> = {
  default: TYPOGRAPHY.bodyLead,
  strong: TYPOGRAPHY.bodyLeadStrong,
  muted: TYPOGRAPHY.bodyLeadMuted,
  onLight: TYPOGRAPHY.bodyLeadOnLight,
};

interface LeadParagraphProps extends React.ComponentPropsWithoutRef<'p'> {
  variant?: LeadParagraphVariant;
}

export function LeadParagraph({
  variant = 'default',
  className,
  children,
  ...props
}: LeadParagraphProps) {
  return (
    <p className={cn(leadParagraphVariants[variant], className)} {...props}>
      {children}
    </p>
  );
}

interface RichTextProps {
  content: string;
  className?: string;
  paragraphClassName?: string;
}

export function RichText({
  content,
  className,
  paragraphClassName = TYPOGRAPHY.bodyLead,
}: RichTextProps) {
  const paragraphs = content.split('\n\n');

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={cn(index > 0 && 'mt-4', paragraphClassName)}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
