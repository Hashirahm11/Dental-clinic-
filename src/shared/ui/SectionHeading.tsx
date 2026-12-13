import type { ReactNode } from 'react';
import { cn } from '@/src/shared/lib/cn';

export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  tone = 'dark',
  action,
  className,
}: SectionHeadingProps) {
  const isLight = tone === 'light';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        action ? 'md:flex-row md:items-end md:justify-between' : '',
        className
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'text-center mx-auto')}>
        {kicker && (
          <p
            className={cn(
              'text-[13px] font-medium tracking-[0.04em] mb-2.5',
              isLight ? 'text-muted-inverse' : 'text-accent'
            )}
          >
            {kicker}
          </p>
        )}
        <h2
          className={cn(
            'font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.18] tracking-[-0.02em] font-medium',
            isLight ? 'text-white' : 'text-foreground'
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-3.5 text-[16px] leading-[1.65]',
              isLight ? 'text-muted-inverse' : 'text-muted'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
