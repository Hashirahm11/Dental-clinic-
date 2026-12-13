import type { ReactNode } from 'react';
import type { StudioImage } from '@/src/data/images';
import { cn } from '@/src/shared/lib/cn';
import { StudioImageFrame } from './StudioImageFrame';

export interface ImageSectionProps {
  id?: string;
  kicker?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  image: StudioImage;
  imageSide?: 'left' | 'right';
  surface?: 'ivory' | 'white' | 'sage';
  aspectClass?: string;
  action?: ReactNode;
}

const SURFACE_BG: Record<NonNullable<ImageSectionProps['surface']>, string> = {
  ivory: 'bg-surface',
  white: 'bg-surface-elevated',
  sage: 'bg-surface-sage',
};

export function ImageSection({
  id,
  kicker,
  title,
  paragraphs,
  bullets,
  image,
  imageSide = 'right',
  surface = 'ivory',
  aspectClass = 'aspect-[4/3]',
  action,
}: ImageSectionProps) {
  return (
    <section id={id} className={cn('py-16 lg:py-24', SURFACE_BG[surface])}>
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div
          className={cn(
            'lg:col-span-6 space-y-5',
            imageSide === 'left' ? 'lg:order-2' : 'lg:order-1'
          )}
        >
          {kicker && (
            <p className="text-[13px] font-medium tracking-[0.04em] text-accent">{kicker}</p>
          )}
          <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.45rem)] leading-[1.18] tracking-[-0.02em] font-medium text-foreground">
            {title}
          </h2>
          <div className="space-y-4 text-[16px] leading-[1.7] text-muted">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          {bullets && bullets.length > 0 && (
            <ul className="pt-2 space-y-2.5 text-[15px] text-foreground">
              {bullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-warm shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {action && <div className="pt-2">{action}</div>}
        </div>

        <div
          className={cn(
            'lg:col-span-6',
            imageSide === 'left' ? 'lg:order-1' : 'lg:order-2'
          )}
        >
          <StudioImageFrame image={image} aspectClass={aspectClass} />
        </div>
      </div>
    </section>
  );
}
