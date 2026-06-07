import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const actionLinkVariants = cva(
  'text-xs font-bold uppercase tracking-widest flex items-center transition-all group',
  {
    variants: {
      variant: {
        hero: 'flex-1 min-w-[140px] px-6 py-4 border border-zinc-700 justify-between text-zinc-100 hover:bg-zinc-900',
        primary:
          'w-full bg-zinc-100 text-black py-4 px-8 justify-between hover:bg-white group/btn',
        secondary:
          'w-full bg-black border border-zinc-700 text-zinc-100 py-4 px-8 justify-between hover:bg-zinc-900 group/btn',
        ctaPrimary:
          'w-full sm:w-auto min-w-[200px] bg-zinc-100 text-black py-4 px-8 justify-center gap-3 hover:bg-white',
        ctaOutline:
          'w-full sm:w-auto min-w-[200px] bg-transparent border border-zinc-700 text-zinc-100 py-4 px-8 justify-center gap-3 hover:bg-zinc-900',
      },
    },
    defaultVariants: {
      variant: 'hero',
    },
  },
);

interface ActionLinkProps
  extends React.ComponentPropsWithoutRef<typeof Link>,
    VariantProps<typeof actionLinkVariants> {
  label: string;
  showArrow?: boolean;
}

export function ActionLink({
  label,
  href,
  variant,
  showArrow = true,
  className,
  ...props
}: ActionLinkProps) {
  const isHero = variant === 'hero';
  const arrowGroup = variant === 'primary' || variant === 'secondary' ? 'group-hover/btn:translate-x-1' : 'group-hover:translate-x-1';

  return (
    <Link href={href} className={cn(actionLinkVariants({ variant }), className)} {...props}>
      <span>{label}</span>
      {showArrow && (
        <ArrowRight
          className={cn(
            'w-4 h-4 transition-all',
            isHero ? 'text-zinc-500 group-hover:text-zinc-100 group-hover:translate-x-1' : arrowGroup,
            !isHero && 'transition-transform',
          )}
        />
      )}
    </Link>
  );
}
