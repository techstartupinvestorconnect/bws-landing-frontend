import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BulletListProps {
  items: readonly string[];
  size?: 'sm' | 'md';
  tone?: 'muted' | 'default';
  className?: string;
}

const sizeStyles = {
  sm: 'text-xs text-zinc-500',
  md: 'text-sm text-zinc-300',
} as const;

export function BulletList({ items, size = 'sm', tone = 'muted', className }: BulletListProps) {
  const textClass = tone === 'default' && size === 'md' ? 'text-sm text-zinc-400' : sizeStyles[size];

  return (
    <ul className={cn('space-y-4', className)}>
      {items.map((item) => (
        <li key={item} className={cn('flex gap-3', textClass)}>
          <ArrowRight className="w-4 h-4 shrink-0 text-zinc-700 mt-0.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
