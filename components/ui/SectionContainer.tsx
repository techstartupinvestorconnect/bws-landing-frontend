import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const sectionContainerVariants = cva('px-6', {
  variants: {
    variant: {
      default: 'max-w-7xl mx-auto',
      bordered: 'border-y border-zinc-900 bg-black',
      panel: 'border-b border-zinc-900 bg-black',
      muted: 'border-y border-zinc-900 bg-zinc-950/30',
      light: 'bg-zinc-100 text-black',
      cta: 'relative overflow-hidden bg-black border-t border-zinc-900',
    },
    spacing: {
      default: 'py-24 md:py-32',
      hero: 'pt-32 pb-18 md:pt-44 md:pb-18',
      pageHero: 'pt-24 md:pt-32',
      none: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    spacing: 'default',
  },
});

interface SectionContainerProps
  extends React.ComponentPropsWithoutRef<'section'>,
    VariantProps<typeof sectionContainerVariants> {
  innerClassName?: string;
}

export function SectionContainer({
  variant,
  spacing,
  className,
  innerClassName,
  children,
  ...props
}: SectionContainerProps) {
  const needsInnerContainer =
    variant === 'bordered' || variant === 'light' || variant === 'muted' || variant === 'panel';

  return (
    <section className={cn(sectionContainerVariants({ variant, spacing }), className)} {...props}>
      {needsInnerContainer ? (
        <div className={cn('max-w-7xl mx-auto', innerClassName)}>{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
